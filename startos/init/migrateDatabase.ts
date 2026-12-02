import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { postgresDaemons, postgresUrl } from '../utils'

// Schema failures must abort init while StartOS can roll back updates.
export const migrateDatabase = sdk.setupOnInit(
  async (effects, kind, progress) => {
    if (!kind) return

    const password = await storeJson.read((store) => store.pgPassword).once()
    if (!password) throw new Error('No pgPassword found in store.json')

    const timeout = 300_000
    const relay = sdk.SubContainer.of(
      effects,
      { imageId: 'buzz-relay' },
      sdk.Mounts.of(),
      'buzz-migrate',
    )
    const phase = progress.addPhase(i18n('Applying database migrations'), 1)
    let failure: string | null = null

    await postgresDaemons(effects, password)
      .addOneshot('migrate', {
        subcontainer: relay,
        exec: {
          // Failed oneshots retry, so report the error after the chain stops.
          fn: async (_subcontainer, signal) => {
            if (signal.aborted) return null

            phase.start()
            const abort = new AbortController()
            const cancel = () => abort.abort()
            signal.addEventListener('abort', cancel, { once: true })
            try {
              const result = await relay.exec(
                ['/usr/local/bin/buzz-admin', 'migrate'],
                {
                  env: { DATABASE_URL: postgresUrl(password) },
                  timeout,
                  abort,
                },
              )
              if (result.exitCode !== 0)
                failure =
                  result.stderr.toString().trim() ||
                  `buzz-admin migrate exited with ${result.exitCode}`
              return null
            } finally {
              signal.removeEventListener('abort', cancel)
            }
          },
        },
        requires: ['postgres'],
      })
      .runUntilSuccess(timeout)

    if (failure) throw new Error(failure)
    phase.complete()
  },
)
