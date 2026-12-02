import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US:
      'Updates Buzz Relay to 0.3.0. Listed public stream and forum channel names must now be unique within each community, ignoring case; archived channels still count. Before updating, rename duplicate channels in Buzz and take a backup. If database migrations fail, StartOS rejects the update and restores the previous package and data. [Upstream changes](https://github.com/block/buzz/compare/9e8c9fc...75d38b6).',
    es_ES:
      'Actualiza Buzz Relay a 0.3.0. Los nombres de los canales públicos listados de tipo stream y foro deben ser únicos en cada comunidad, sin distinguir mayúsculas; los canales archivados también cuentan. Antes de actualizar, renombra los canales duplicados en Buzz y crea una copia de seguridad. Si fallan las migraciones de la base de datos, StartOS rechaza la actualización y restaura el paquete y los datos anteriores. [Cambios de upstream](https://github.com/block/buzz/compare/9e8c9fc...75d38b6).',
    de_DE:
      'Aktualisiert Buzz Relay auf 0.3.0. Namen gelisteter öffentlicher Stream- und Forumkanäle müssen innerhalb jeder Community ohne Beachtung der Groß-/Kleinschreibung eindeutig sein; archivierte Kanäle zählen mit. Vor dem Update doppelte Kanalnamen in Buzz ändern und ein Backup erstellen. Schlagen Datenbankmigrationen fehl, verwirft StartOS das Update und stellt das vorherige Paket und dessen Daten wieder her. [Upstream-Änderungen](https://github.com/block/buzz/compare/9e8c9fc...75d38b6).',
    pl_PL:
      'Aktualizuje Buzz Relay do wersji 0.3.0. Nazwy widocznych publicznych kanałów typu stream i forum muszą być unikalne w każdej społeczności, bez względu na wielkość liter; kanały zarchiwizowane również się liczą. Przed aktualizacją zmień powtarzające się nazwy kanałów w Buzz i wykonaj kopię zapasową. Jeśli migracje bazy danych się nie powiodą, StartOS odrzuci aktualizację i przywróci poprzedni pakiet oraz dane. [Zmiany upstream](https://github.com/block/buzz/compare/9e8c9fc...75d38b6).',
    fr_FR:
      'Met à jour Buzz Relay vers 0.3.0. Les noms des canaux publics listés de type stream et forum doivent être uniques dans chaque communauté, sans tenir compte de la casse ; les canaux archivés comptent aussi. Avant la mise à jour, renommez les canaux en double dans Buzz et effectuez une sauvegarde. Si les migrations de la base de données échouent, StartOS refuse la mise à jour et restaure le paquet et les données précédents. [Modifications en amont](https://github.com/block/buzz/compare/9e8c9fc...75d38b6).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
