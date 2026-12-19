# EasyAuth changelog

[EasyAuth](EasyAuth)

This page lists every EasyAuth version that was published on Modrinth or GitHub, newest first. The date is the date of the first publication. For the config options, see [Config](EasyAuth-Config).

## 3.x

### 3.5.3 (2026-12-11)

- Added Minecraft 26.4 support on Fabric and NeoForge
- Changed: on NeoForge 26.4, EasyAuth commands check only the vanilla operator level. The LuckPerms nodes `easyauth.commands.*` have no effect there.

### 3.5.2 (2026-11-23)

- Fixed: a player who left the server dead and joined again got no death screen before login ([#292](https://github.com/NikitaCartes/EasyAuth/issues/292))
- Fixed an "Internal server error" kick when an offline player joins.

### 3.5.1 (2026-11-16)

- Added NeoForge support for Minecraft 1.21 - 26.3. The NeoForge version needs no other mods
- Fixed bugs of `hide-player-coords` ([#289](https://github.com/NikitaCartes/EasyAuth/issues/289)): moves to the world spawn after a crash, copies of vehicles after `/logout`, and wrong respawn points before login
- Fixed messages without text on the first server start.

### 3.4.4 (2026-07-27)

- Fixed `player-invulnerable`: before login, players took damage from other players, explosions and potions
- Fixed an endless vanish on login with `vanish-until-auth` ([#278](https://github.com/NikitaCartes/EasyAuth/issues/278))
- Fixed an error when a client disconnects during the join ([#276](https://github.com/NikitaCartes/EasyAuth/issues/276))
- Added Minecraft 26.3 support (2026-09-19).

### 3.4.3 (2026-04-07)

- Added the `ip-limit` section in `extended.conf`: limits for the number of accounts and of sessions for each IP address ([#200](https://github.com/NikitaCartes/EasyAuth/issues/200))
- Added PostgreSQL support, and the commands `auth setUuid`, `auth clearUuid` and `auth getUuid` ([#249](https://github.com/NikitaCartes/EasyAuth/issues/249))
- Added `skip-all-auth-checks-not-for-operators`, `skip-all-auth-checks-not-for-registered-players`, `allow-custom-packets-for-non-op` and `allowed-custom-packets`
- Fixed `auth update` for online players ([#244](https://github.com/NikitaCartes/EasyAuth/issues/244)), config files that did not load ([#225](https://github.com/NikitaCartes/EasyAuth/issues/225)), and players that moved before login ([#261](https://github.com/NikitaCartes/EasyAuth/issues/261))
- Added Minecraft 26.1 support (as 3.4.3-SNAPSHOT.48, 2026-03-31) and Minecraft 26.2 support (as 3.4.3-SNAPSHOT.49, 2026-06-19).

### 3.4.2 (2026-02-18)

- Added `allow-custom-packets` and `allow-all-packets`: unauthenticated players can send packets of other mods, or all packets
- Fixed: the server handled packets of unauthenticated players ([#230](https://github.com/NikitaCartes/EasyAuth/issues/230))
- Fixed: with `forced-offline-uuid`, players with an online account could not join
- Fixed `hide-player-coords` for players with an online account on `online-mode` servers ([#251](https://github.com/NikitaCartes/EasyAuth/issues/251)).

### 3.4.1 (2025-12-12)

- Added Minecraft 1.21.11 support, and builds for 1.19.4 - 1.21.8 again
- Fixed: the config did not get new options after an update ([#239](https://github.com/NikitaCartes/EasyAuth/issues/239))
- Fixed a crash on config reload ([#248](https://github.com/NikitaCartes/EasyAuth/issues/248)), the MongoDB connection ([#247](https://github.com/NikitaCartes/EasyAuth/issues/247)) and a conflict with QuickBackupMulti ([#232](https://github.com/NikitaCartes/EasyAuth/issues/232))
- Fixed wrong messages when an admin removes or updates an account that does not exist.

### 3.4.0 (2025-10-08)

- Added Minecraft 1.21.9 and 1.21.10 support. A first build was published as 3.4.0-SNAPSHOT.1 on 2025-10-03
- Fixed: with `hide-player-coords` off, players got no register prompt ([#237](https://github.com/NikitaCartes/EasyAuth/issues/237))
- Fixed a false UUID mismatch, and `prevent-another-location-kick`, which did not stop the kick.

### 3.3.6 (2025-08-20)

- Added `prevent-offline-players-with-online-usernames`: offline players cannot join with the nickname of a premium account
- Added `check-offline-players-with-online-usernames`: EasyAuth checks the nickname of an offline player for a premium account on each join
- Fixed the command reload, and the detection of offline players that join with an online account
- Added Minecraft 1.21.7 and 1.21.8 support, and a build for 1.19.4.

### 3.3.5 (2025-06-27)

- Fixed: EasyAuth did not start on Java 17 ([#199](https://github.com/NikitaCartes/EasyAuth/issues/199))
- Changed the Mexican Spanish translation.

### 3.3.4 (2025-06-24)

- Changed: with `enable-global-password` on and `single-use-global-password` off, the `/register` command is off
- Fixed: a change of `single-use-global-password` did not update `/register`
- Fixed a wrong login message, and a "login required" message that showed two times
- Added builds for Minecraft 1.20 - 1.20.2.

### 3.3.3 (2025-06-21)

- Fixed: with `vanish-until-auth` and a valid session, players joined vanished
- Added builds for Minecraft 1.20.3 - 1.21.1
- Added a Vietnamese translation.

### 3.3.2 (2025-06-16)

- Added Minecraft 1.21.6 support, and builds for 1.21.2 - 1.21.4
- Added `auth setSpawn` with coordinates only, without yaw and pitch
- Fixed: players were not invulnerable and invisible before login
- Fixed `auth markAsOnline` for a player on the server ([#216](https://github.com/NikitaCartes/EasyAuth/issues/216)). The command now checks that the account exists
- Fixed the load of the new language config.

### 3.3.0 (2025-06-01)

- Added `vanish-until-auth`: players stay vanished until login, with the [Vanish](https://github.com/DrexHD/Vanish) mod ([#166](https://github.com/NikitaCartes/EasyAuth/issues/166))
- Added `default-language` for the messages when server-side translation is off
- Removed `hide-players-from-player-list`
- Fixed the minimum and maximum password length messages ([#205](https://github.com/NikitaCartes/EasyAuth/issues/205)), the fake player detection ([#207](https://github.com/NikitaCartes/EasyAuth/issues/207)), and a spawn position outside the world height
- Fixed library conflicts with other mods. EasyAuth no longer bundles `fabric-permissions-api-v0`.

### 3.2.1 (2025-04-20)

- Fixed disconnect messages that showed a translation key in place of the text
- Added builds for all Minecraft versions from 1.20 to 1.21.5.

### 3.2.0 (2025-04-05)

- Added the LuckPerms contexts `easyauth:authenticated` and `easyauth:online_account` ([#197](https://github.com/NikitaCartes/EasyAuth/issues/197))
- Added `log-player-login`, `log-player-registration` and the command `auth getOnlinePlayers` ([#171](https://github.com/NikitaCartes/EasyAuth/issues/171))
- Removed `use-simpleauth-db`
- Fixed: EasyAuth did not start on Java 17 ([#199](https://github.com/NikitaCartes/EasyAuth/issues/199))
- Fixed duplicate config files ([#196](https://github.com/NikitaCartes/EasyAuth/issues/196)) and conflicts with other mods ([#198](https://github.com/NikitaCartes/EasyAuth/issues/198)).

### 3.1.11 (2025-03-25)

- Added Minecraft 1.21.5 support
- Fixed server-side translation ([#163](https://github.com/NikitaCartes/EasyAuth/issues/163))
- Fixed: with `hide-player-coords`, a vehicle disappeared when the player logged out in a different dimension ([#141](https://github.com/NikitaCartes/EasyAuth/issues/141)).

### 3.1.10 (2025-03-19)

- Fixed a possible crash during the password migration
- Added builds for Minecraft 1.17 - 1.18.2 (2025-03-22).

### 3.1.9 (2025-03-19)

- Fixed passwords that EasyAuth hashed with the wrong algorithm.

### 3.1.8 (2025-03-16)

- Added builds for Minecraft 1.19 - 1.20.2.

### 3.1.7 (2025-03-15)

- Fixed a config that did not load, and the password migration
- Added builds for Minecraft 1.20.3 - 1.20.6.

### 3.1.6 (2025-03-15)

- Changed the password hash algorithm to BCrypt. EasyAuth converts Argon2 passwords to BCrypt automatically
- Added a backup of each config file before EasyAuth writes the file again, in `config/EasyAuth/backup`
- Removed `confirmed-online-players`, `forced-offline-players` and `check-unmigrated-argon2`.

### 3.1.5 (2025-03-08)

- Fixed the global password
- Fixed a wrong escape of `'` in config files, and a missing translation key.

### 3.1.4 (2025-03-04)

- Fixed a bug with Carpet fake players ([#188](https://github.com/NikitaCartes/EasyAuth/issues/188)).

### 3.1.3 (2025-03-02)

- Fixed a bug in the MySQL migration.

### 3.1.2 (2025-03-02)

- Fixed a bug with linked Floodgate players ([#186](https://github.com/NikitaCartes/EasyAuth/issues/186)), and a missing translation key.

### 3.1.1 (2025-03-01)

- Fixed messages that did not show `min-password-chars` and `max-password-chars` ([#178](https://github.com/NikitaCartes/EasyAuth/issues/178))
- Fixed bugs in the MySQL connection.

### 3.1.0 (2025-03-01)

- Changed the default database to SQLite, with the username as the key. Removed LevelDB: EasyAuth moves LevelDB data to SQLite automatically
- Changed the password hash algorithm to Argon2, and the default of `teleportation-timeout-ms` from 5 to 20
- Added `single-use-global-password`, `offline-by-default`, `hide-inventory`, `allow-case-insensitive-username`, `authentication-prompt-interval` and `mojang-api-settings`
- Added the commands `account online`, `auth markAsOffline`, `auth markAsOnline` and `auth getPlayerInfo`. Removed `auth addToForcedOffline`
- Changed: a player can join when the same nickname is online from the same IP address. Fixed `hide-player-coords` with C2ME ([#164](https://github.com/NikitaCartes/EasyAuth/issues/164)).

### 3.0.27 (2024-10-27)

- Fixed sessions on Minecraft 1.21.2 and later
- Added Minecraft 1.21.4 support.

### 3.0.26 (2024-10-27)

- Added Minecraft 1.21.2 and 1.21.3 support
- Fixed a connection bug, and UUIDs in chat that were not clickable in some languages
- Fixed nicknames on servers with a Turkish system locale
- Changed the Simplified Chinese, French and Ukrainian translations.

### 3.0.25 (2024-05-20)

- Fixed: premium players stayed invulnerable after `/logout`
- Added Minecraft 1.21 and 1.21.1 support (2024-06-16), and a 1.21.2 build (2024-10-27).

### 3.0.24 (2024-05-05)

- Fixed: with `hide-player-coords`, players spawned in the wrong dimension.

### 3.0.23 (2024-05-05)

- Added Minecraft 1.20.5 and 1.20.6 support
- Fixed `auth list` ([#120](https://github.com/NikitaCartes/EasyAuth/issues/120)).

### 3.0.21 (2023-12-24)

- Changed the config system: the config is now in `config/EasyAuth/`, in `main.conf`, `extended.conf`, `storage.conf`, `technical.conf` and `translation.conf`
- Added `/reg` as an alias of `/register`, and the messages `text.easyauth.validSession` and `text.easyauth.onlinePlayerLogin`
- Changed: a player who left the server on the death screen dies again after login, so the coordinates do not leak ([#116](https://github.com/NikitaCartes/EasyAuth/issues/116))
- Fixed the endless "Loading terrain" screen ([#58](https://github.com/NikitaCartes/EasyAuth/issues/58)) and the hiding of players in the tab list
- Added Italian and Traditional Chinese translations.

### 3.0.20 (2023-12-05)

- Added Minecraft 1.20.3 and 1.20.4 support.

### 3.0.19 (2023-07-29)

- Added `skipAllAuthChecks`, for servers where another mod or a proxy does the authentication
- Changed `premiumAutologin`: it now only lets online players skip the login
- Changed: with `spawnOnJoin`, a player on a vehicle mounts the vehicle again after login
- Fixed a conflict with LuckPerms when `forcedOfflineUuids` is on
- Added Minecraft 1.20.2 support (2023-09-21), and builds for 1.19.1 - 1.19.4 (2023-10-09).

### 3.0.18 (2023-07-04)

- Added `allowCommands` and `allowedCommands` to allow all commands, or some commands, before login
- Fixed an error at server start when `server.properties` has no `enforce-secure-profile` line ([#97](https://github.com/NikitaCartes/EasyAuth/issues/97)).

### 3.0.0-17 (2023-06-12)

- Changed: `forcedOfflinePlayers` has priority over `verifiedOnlinePlayer`, and `auth addToForcedOffline` removes the player from `verifiedOnlinePlayer`
- Changed the default of `premiumAutologin` to `true`, and added a warning when `online-mode` is on with `premiumAutologin` off
- Improved debug logging

### 3.0.0-16 (2023-06-07)

- Added Minecraft 1.20 support
- Added the list `verifiedOnlinePlayer` ([#51](https://github.com/NikitaCartes/EasyAuth/issues/51))
- Added a warning about `enforce-secure-profile` ([#68](https://github.com/NikitaCartes/EasyAuth/issues/68))
- Added a Polish translation
- Fixed: online players were sometimes treated as offline ([#51](https://github.com/NikitaCartes/EasyAuth/issues/51))
- Fixed a blank UUID in the console log ([#88](https://github.com/NikitaCartes/EasyAuth/issues/88))
- Fixed the MySQL reconnect and the Placeholder API formatting in the offline UUID and registered players messages

### 3.0.0-15 (2023-03-17)

- Added Minecraft 1.19.4 support
- Fixed a few null errors

### 3.0.0-14 (2023-02-06)

- Added `floodgateBypassUsernameRegex`: Floodgate players can join when their username does not match the username regex
- Added a database autosave
- Added a Ukrainian translation
- Added builds for Minecraft 1.17 - 1.18.2
- Fixed falling through half-blocks on login and the Mojang API check ([#83](https://github.com/NikitaCartes/EasyAuth/issues/83))
- Reworked fake player detection

### 3.0.0-11 (2022-12-12)

- Added Minecraft 1.19.3 support
- Added a database save on `save-all` and a database reconnect on `auth reload`
- Improved the kick after too many login attempts
- Fixed the hiding of unauthenticated players in the tab list
- Fixed the command check before login: it allowed commands that start with `login`, `register` or `l` ([#56](https://github.com/NikitaCartes/EasyAuth/issues/56))
- Changed the Simplified Chinese translation

### 3.0.0-8 (2022-07-27)

- Added Minecraft 1.19.1 and 1.19.2 support
- Fixed the MongoDB connection string
- Changed: EasyAuth creates the `levelDBStore` folder only with LevelDB
- Changed the Czech translation

### 3.0.0-7 (2022-06-24)

- Fixed commands before login ([#52](https://github.com/NikitaCartes/EasyAuth/issues/52))
- Fixed server-side translation ([#36](https://github.com/NikitaCartes/EasyAuth/issues/36))

### 3.0.0-6 (2022-06-07)

- Added Minecraft 1.19 support
- Added Floodgate support with `floodgateAutologin`
- Added [Text Placeholder API](https://modrinth.com/mod/placeholder-api) formats in messages
- Changed the MySQL options to `MySQLHost`, `MySQLUser` and `MySQLPassword` and fixed the MySQL connection ([#37](https://github.com/NikitaCartes/EasyAuth/issues/37))
- Fixed softlocks in portals ([#48](https://github.com/NikitaCartes/EasyAuth/issues/48)) and crashes with fake players ([#46](https://github.com/NikitaCartes/EasyAuth/issues/46))

## 2.x

### 2.2.2 (2022-03-01)

- Added Minecraft 1.18.2 support
- Added MySQL support: `databaseType` replaced `useMongoDB`, and the options `MySQLConnectionString`, `MySQLDatabase` and `MySQLTableName` are new
- Added `resetLoginAttemptsTime` (default 120 seconds): the time before a player can join again after a kick for too many login attempts
- Fixed several bugs with login attempts.

### 2.1.0 (2022-01-30)

- Fixed: EasyAuth created two database folders, `levelDBStore` and `leveldbStore` ([#29](https://github.com/NikitaCartes/EasyAuth/issues/29))
- Fixed a lag spike on the first join of a player ([#31](https://github.com/NikitaCartes/EasyAuth/issues/31))
- Changed: `hideUnauthenticatedPLayersFromPlayerList` has no effect for now
- Fixed the Turkish translation.

### 2.0.6 (2022-01-10)

- Added `auth addToForcedOffline <player>` to add a player to `forcedOfflinePlayers`
- Added `enableServerSideTranslation` to turn off server-side translation
- Changed the default operator level of the `auth` commands from 4 to 3, except `auth setGlobalPassword`
- Fixed: players sometimes stayed invulnerable after login ([#23](https://github.com/NikitaCartes/EasyAuth/issues/23))
- Added a Turkish translation.

### 2.0.5 (2021-11-30)

- Added Minecraft 1.18 support, with builds for 1.17 and 1.17.1
- Added [permissions](EasyAuth-Permissions) for the commands
- Added `auth uuid <player>` and `auth list`, and fixed `auth update`
- Changed the default of `hideUnauthenticatedPLayersFromPlayerList` to `false`
- Added a Czech translation.

### 2.0.4 (2021-11-11)

- Added Minecraft 1.18-pre1 support
- Changed: with a global password, a player can log in with the global password or with a password from `auth register`
- Added `hideUnauthenticatedPLayersFromPlayerList` to hide unauthenticated players from the tab list. Premium players and Carpet fake players stay visible
- Fixed the MongoDB connection ([#15](https://github.com/NikitaCartes/EasyAuth/issues/15)): `MongoDBConnectionString` and `MongoDBDatabase` replaced `mongoDBCredentials`
- Fixed the registration ([#14](https://github.com/NikitaCartes/EasyAuth/issues/14)).

## 1.x

EasyAuth is a fork of [SimpleAuth](https://github.com/samolego/SimpleAuth) by samolego. Versions before 1.8.0 are SimpleAuth releases, and this page does not list them. Versions 1.8.0 - 1.8.2 still have the name SimpleAuth.

### 1.9.7 (2021-08-21)

- Added `/l` as an alias of `/login`, and `enableAliases` to turn off the alias
- Changed: passwords can contain special characters such as `@`, `#` and `!`. Such a password must be in quotes
- Fixed a crash when a player unregisters the account.

### 1.9.6 (2021-08-20)

- Fixed `account unregister <password>`, which did not remove the account ([#11](https://github.com/NikitaCartes/EasyAuth/issues/11))
- Fixed a crash on server stop after `auth remove <uuid>`
- Added builds for Minecraft 1.17 and 1.17.1.

### 1.9.5 (2021-08-01)

- Added `teleportationTimeoutInMs`: the minimum time between two teleports of unauthenticated players, to send fewer packets ([#8](https://github.com/NikitaCartes/EasyAuth/issues/8))
- Changed: EasyAuth is a server-only mod.

### 1.9.3 (2021-07-17)

- Added server-side translation: players see messages in the language of their game
- Added builds for Minecraft 1.17 and 1.17.1.

### 1.9.2 (2021-07-16)

- Changed how EasyAuth reads the SimpleAuth database. The option is now `useSimpleAuthDatabase`.

### 1.9.1 (2021-07-15)

- Renamed the mod from SimpleAuth to EasyAuth
- Added an option to use the existing SimpleAuth database.

### 1.9.0 (2021-07-11)

- Added Minecraft 1.17.1 support
- Fixed broken characters ("B§") in messages.

### 1.8.2 (2021-06-24)

- Fixed a bug with `forceoOfflineUuids`.

### 1.8.1 (2021-06-23)

- Fixed bugs on Minecraft 1.17: 1.8.0 was built for an old 1.17 snapshot.

### 1.8.0 (2021-06-23)

- Added Minecraft 1.17 support. This first release of the fork still has the name SimpleAuth
- Removed Forge support. The mod runs on Fabric only
- Added a Brazilian Portuguese translation.
