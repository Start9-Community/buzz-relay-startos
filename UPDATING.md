# Updating the upstream version

Upstream is the prebuilt image `ghcr.io/block/buzz`, built from the `block/buzz`
monorepo. Since `0.3.0` the registry carries relay release tags (`:0.3.0`),
moving aliases (`:0.3`, `:latest`) and per-commit `sha-<short>` tags, plus the
floating `:main`. This package pins an exact release tag, never an alias or
`:main`, so an install can never pull an image it has not been tested against.
A bump is a deliberate act, not something `npm update` or a floating tag does
for you.

The manifest version follows the `buzz-relay` **crate** version at the pinned
commit, which for a release tag is the release number itself.

## Determining the upstream version

The current pin is the `IMAGE` build arg of the `buzz-relay` image in
`startos/manifest/index.ts`, which the root `Dockerfile` builds on.

Take the newest relay release tag. Its index annotation
`org.opencontainers.image.revision` names the commit; read the crate version
there to confirm it matches the tag, and confirm the image is multi-arch:

```bash
TAG=0.3.0
TOKEN=$(curl -s "https://ghcr.io/token?scope=repository:block/buzz:pull&service=ghcr.io" | jq -r .token)
curl -s -H "Authorization: Bearer $TOKEN" \
  -H "Accept: application/vnd.oci.image.index.v1+json" \
  "https://ghcr.io/v2/block/buzz/manifests/$TAG" |
  jq '{rev: .annotations["org.opencontainers.image.revision"], arch: [.manifests[].platform.architecture]}'
COMMIT=<rev from above>
curl -sL "https://raw.githubusercontent.com/block/buzz/$COMMIT/crates/buzz-relay/Cargo.toml" | grep -m1 '^version'
```

## Applying the bump

1. `startos/manifest/index.ts` — set the `buzz-relay` image's `IMAGE` build
   arg to `ghcr.io/block/buzz:<release tag>`. Leave the other five images alone;
   they track their own upstreams.
2. `startos/versions/current.ts` — set `version` to `<crate version>:0`, or bump
   the revision instead if the crate version has not moved since the last
   release.
3. Re-read the relay's env surface for anything added, removed, or renamed:
   `crates/buzz-relay/src/config.rs` against the env block in `startos/main.ts`.
   A silently-dropped variable will not fail the build.
4. Re-read `crates/buzz-pair-relay/src/lib.rs`'s "Deployment" section. It is the
   contract `assets/Caddyfile` implements — the sidecar stays on loopback, only
   `/pair` reaches it, and the proxy enforces the read timeout. If upstream
   changes the path or those responsibilities, the Caddyfile changes with it.
5. Re-read `crates/buzz-admin/src/main.rs` if Manage Members misbehaves — the
   `list-members` table format is parsed by `parseMembers` in
   `startos/utils/buzzAdmin.ts`, and a column change there breaks parsing
   silently.
   The action also assumes the owner appears as a `list-members` row it must
   never offer, and that a role change needs a `remove-member` before the
   `add-member` (upstream inserts `ON CONFLICT … DO NOTHING`).

## Schema migration compatibility

`init/migrateDatabase.ts` starts PostgreSQL temporarily and runs upstream's
`buzz-admin migrate` during install, update and restore. A failure fails initialization;
on an update, StartOS restores the previous package and data. Keep schema
work in this phase, not only at relay startup: a startup failure is too late
for update rollback. The running relay has `BUZZ_AUTO_MIGRATE=false`.

Diff the two commits' `migrations/` listings (the contents API at each ref;
GitHub's compare truncates its file list on a large range) and read every new
file for a `RAISE EXCEPTION`. A fresh install never exercises populated-data
guards.

The guards that matter as of `0.3.0` (migrations `0069`–`0086`):

- Upstream's migrator prebuilds missing indexes for `0076`, `0078`, and
  `0081`, each in its own transaction under a one-second lock and five-second
  statement budget. `0086` builds its index inline under the same budgets.
  A larger database can still exceed a budget and fail the update. The
  out-of-band prebuild is described in upstream's
  `docs/artifact-sync-deployment.md`, `docs/profile-search.md`, and
  `docs/private-media-index-deployment.md`; this package does not automate
  those maintenance procedures. Direct SQL application of `0076`, `0078`,
  and `0081` refuses a populated table instead of using the migrator's
  prebuild path.
- `0083` refuses duplicate case-insensitive listed channel names. Upstream
  ships it as the contract half of a two-release rule
  (`docs/channel-name-uniqueness-deployment.md`). A database with duplicates
  fails the update rather than leaving the new relay crash-looping. The
  affected channels are open, not unlisted, not deleted streams and forums,
  grouped by `lower(name)` per community; archived channels still count.
  Release notes must tell users to resolve duplicates before updating.

## What must not change in a bump

The relay creates its community under `RELAY_URL`'s host and cannot move it, so
an upgrade must keep serving the host recorded in `store.json`'s
`boundRelayUrl`. Never repoint that field as part of a version bump, and never
reintroduce a code path that rewrites it — see `AGENTS.md` § This repo.
