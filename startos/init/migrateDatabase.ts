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

    const phase = progress.addPhase(i18n('Applying database migrations'), 1)
    phase.start()
    await postgresDaemons(effects, password)
      .addOneshot('migrate', {
        subcontainer: sdk.SubContainer.of(
          effects,
          { imageId: 'buzz-relay' },
          sdk.Mounts.of(),
          'buzz-migrate',
        ),
        exec: {
          command: ['/usr/local/bin/buzz-admin', 'migrate'],
          env: { DATABASE_URL: postgresUrl(password) },
        },
        requires: ['postgres'],
      })
      .runUntilSuccess(300_000)
    phase.complete()
  },
)
