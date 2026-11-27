import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US:
      'Updates Buzz Relay to 0.3.0. The first start after updating applies the new database migrations before the relay comes up. If two listed channels share a name (ignoring case), the relay stops at startup until one is renamed. Requires StartOS 0.4.2 or newer.',
    es_ES:
      'Actualiza Buzz Relay a 0.3.0. El primer inicio tras la actualización aplica las nuevas migraciones de la base de datos antes de que el relay arranque. Si dos canales listados comparten nombre (sin distinguir mayúsculas), el relay se detiene al iniciar hasta que se renombre uno. Requiere StartOS 0.4.2 o posterior.',
    de_DE:
      'Aktualisiert Buzz Relay auf 0.3.0. Der erste Start nach dem Update wendet die neuen Datenbankmigrationen an, bevor das Relay startet. Haben zwei gelistete Kanäle denselben Namen (ohne Beachtung der Groß-/Kleinschreibung), hält das Relay beim Start an, bis einer umbenannt wird. Erfordert StartOS 0.4.2 oder neuer.',
    pl_PL:
      'Aktualizuje Buzz Relay do wersji 0.3.0. Pierwsze uruchomienie po aktualizacji stosuje nowe migracje bazy danych, zanim relay wystartuje. Jeśli dwa publiczne kanały mają tę samą nazwę (bez względu na wielkość liter), relay zatrzymuje się przy starcie, dopóki jeden z nich nie zmieni nazwy. Wymaga StartOS 0.4.2 lub nowszego.',
    fr_FR:
      'Met à jour Buzz Relay vers 0.3.0. Le premier démarrage après la mise à jour applique les nouvelles migrations de la base de données avant que le relais ne démarre. Si deux canaux listés portent le même nom (sans tenir compte de la casse), le relais s’arrête au démarrage jusqu’à ce que l’un d’eux soit renommé. Nécessite StartOS 0.4.2 ou une version ultérieure.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
