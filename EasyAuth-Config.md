## Config File

The configuration has five files in `config/EasyAuth/`:
- `main.conf`: the settings that servers change most often
- `extended.conf`: other settings
- `storage.conf`: the database (SQLite, MySQL, MongoDB or PostgreSQL)
- `translation.conf`: the messages, see [Translations](EasyAuth-Translations)
- `technical.conf`: data of the mod. Do not change this file.

Each file has comments that describe the settings.
The descriptions are also in the [repository](https://github.com/NikitaCartes/EasyAuth/tree/HEAD/src/main/java/xyz/nikitacartes/easyauth/config).

To apply changes while the server runs, use `/auth reload` or the vanilla `/reload` command.
The vanilla `/reload` command also reloads the data packs.
On NeoForge before 26.1, the vanilla `/reload` command does not reload EasyAuth. Use `/auth reload`.

Some options change the commands: `aliases`, `enable-global-password` and `single-use-global-password`.
Before 26.4, `/auth reload` registers `/login` and `/register` again with the new values.
On 26.4 and later, restart the server to apply a change of these options.

## main.conf

| Option | Default | Description |
|--------|---------|-------------|
| [`premium-auto-login`](EasyAuth-AutoLogin-Mojang-accounts) | `true` | Premium players skip the authentication. Needs `online-mode=true` in `server.properties`. |
| [`offline-by-default`](EasyAuth-AutoLogin-Mojang-accounts) | `false` | All players are offline players until they use `/account online`. |
| `floodgate-auto-login` | `true` | Bedrock players (Floodgate) skip the authentication. Fabric only. |
| [`session-timeout`](EasyAuth-Sessions) | `86400` | Time of a session in seconds. `-1` disables sessions. |
| `max-login-tries` | `3` | Number of wrong passwords before the server kicks the player. `-1` for no limit. |
| `kick-timeout` | `60` | Time in seconds to authenticate. Then the server kicks the player. |
| `reset-login-attempts-timeout` | `120` | Time in seconds before a player can join again after a kick for wrong passwords. |
| [`enable-global-password`](EasyAuth-Global-password) | `false` | Players log in or register with the global password. |
| [`single-use-global-password`](EasyAuth-Global-password) | `false` | Players use the global password only to register. |
| [`hide-player-coords`](EasyAuth-Coordinate-Hiding) | `false` | The server teleports the player to `world-spawn` until authentication. |
| `vanish-until-auth` | `true` | Other players do not see the player until authentication. Needs the [Vanish](https://github.com/DrexHD/Vanish) mod. Fabric only. |
| [`world-spawn`](EasyAuth-Coordinate-Hiding) | `minecraft:overworld`, `0 64 0` | The location for `hide-player-coords`: `dimension`, `x`, `y`, `z`, `yaw` and `pitch`. `/auth setSpawn` sets this location. |
| `debug` | `false` | EasyAuth writes more information to the server log. |
| `config-version` | | Used for the automatic migration of the config files. Do not change this value. |

## extended.conf

### Before authentication

| Option | Default | Description |
|--------|---------|-------------|
| `allow-chat` | `false` | Allow chat messages. |
| `allow-commands` | `false` | Allow all commands. |
| `allowed-commands` | `[]` | Commands that players can use. A command is allowed when it starts with an entry of the list. `/login`, `/register`, `/claim`, `/migrate` and the aliases are always allowed. |
| `allow-movement` | `false` | Allow movement. |
| `allow-block-interaction` | `false` | Allow use of blocks, for example to open a chest. |
| `allow-entity-interaction` | `false` | Allow a right click on entities, for example on villagers. |
| `allow-block-breaking` | `false` | Allow players to punch blocks. |
| `allow-entity-attacking` | `false` | Allow attacks on entities. |
| `allow-item-dropping` | `false` | Allow players to drop items. |
| `allow-item-moving` | `false` | Allow players to move items in the inventory. |
| `allow-item-using` | `false` | Allow use of items, for example of a bow. |
| `allow-custom-packets-for-non-op` | `false` | Process custom payload packets and custom click actions of players with operator level 0 or 1. |
| `allow-custom-packets` | `false` | Process custom payload packets and custom click actions of all players. Overrides `allow-custom-packets-for-non-op`. |
| `allowed-custom-packets` | `[]` | Identifiers of custom payload packets to process, for example `voicechat:request_secret`. The identifier must match exactly. With `debug=true`, the log shows the identifiers of declined packets. |
| `allow-all-packets` | `false` | Process all packets. Overrides `allow-custom-packets`. |
| `hide-inventory` | `true` | The player does not see the inventory. |
| `player-invulnerable` | `true` | The player gets no damage. |
| `player-ignored` | `true` | Mobs ignore the player. |
| `teleportation-timeout-ms` | `20` | Minimum time in milliseconds between two teleports of one player back to the position. `0` teleports the player after each movement packet. |
| `authentication-prompt-interval` | `10` | Time in seconds between two messages that ask the player to authenticate. |

### Passwords and nicknames

| Option | Default | Description |
|--------|---------|-------------|
| `aliases` | `login=true`, `register=true` | Enable `/l` for `/login` and `/reg` for `/register`. |
| `min-password-length` | `4` | Minimum length of a password. |
| `max-password-length` | `-1` | Maximum length of a password. `-1` for no limit. |
| [`username-regexp`](EasyAuth-Username-Restriction) | `^[a-zA-Z0-9_]{3,16}$` | Regular expression for valid nicknames. |
| `floodgate-bypass-regex` | `true` | Floodgate players skip the `username-regexp` check. Fabric only. |
| `allow-case-insensitive-username` | `false` | With `false`, one account is for all letter cases of a nickname, and a player must join with the letter case of the account. With `true`, `steve` and `Steve` are different accounts. |
| `prevent-another-location-kick` | `true` | When a player with the nickname of an authenticated player joins from a different IP address, the server rejects the new player. With `false`, the server kicks the authenticated player. |
| [`offline-players-with-premium-nicknames`](EasyAuth-Premium-nickname-migration) | `MIGRATE_ON_PREMIUM_JOIN` | See "Premium nicknames" below. Not released yet: available in the version after 3.5.3. |

### Premium nicknames
 - [offline-players-with-premium-nicknames](EasyAuth-Premium-nickname-migration)
   - Not released yet: available in the version after 3.5.3
   - Sets what happens when an offline player uses the nickname of a premium Minecraft account. Needs `online-mode=true`
   - `ALLOW`: the offline player keeps the nickname. A premium player with the same nickname logs in with the password of the offline account
   - `MIGRATE_ON_PREMIUM_JOIN`: when the premium player joins, the premium player uses `/login` with the offline password to keep the progress, or `/claim` to start over. After `/claim`, the offline player must use `/migrate`
   - `BLOCK_REGISTRATION`: the server kicks new offline players with premium nicknames. A registered offline player keeps the nickname until the premium player joins, then the same as `MIGRATE_ON_PREMIUM_JOIN`
   - `MIGRATE_ALWAYS`: the same as `BLOCK_REGISTRATION`, but a registered offline player must use `/migrate`, also when the premium player did not join
   - Replaces `prevent-offline-players-with-online-usernames` and `check-offline-players-with-online-usernames`
   - **Default**: `MIGRATE_ON_PREMIUM_JOIN`
 - Version 3.5.3 and older have the two old options in place of `offline-players-with-premium-nicknames`:
   - `prevent-offline-players-with-online-usernames` (default `false`): prevent offline players from joining with the nicknames of premium accounts
   - `check-offline-players-with-online-usernames` (default `false`): check at each join whether the nickname of an offline player belongs to a premium account
   - For the conversion to the new option, see [Premium nickname migration](EasyAuth-Premium-nickname-migration)

### Other settings

| Option | Default | Description |
|--------|---------|-------------|
| [`try-portal-rescue`](EasyAuth-Portal-Rescue) | `true` | Rescue a player that is in a portal at the join. |
| [`forced-offline-uuid`](EasyAuth-AutoLogin-Mojang-accounts) | `false` | All players get offline UUIDs, also premium players. |
| `skip-all-auth-checks` | `false` | All players skip the authentication. For proxies that authenticate the players. |
| `skip-all-auth-checks-not-for-registered-players` | `true` | `skip-all-auth-checks` does not apply to registered players. |
| `skip-all-auth-checks-not-for-operators` | `true` | `skip-all-auth-checks` does not apply to operators with level 2 or more. |
| `mojang-api-settings` | | The connection to the Mojang API: `url` (`https://api.minecraftservices.com/minecraft/profile/lookup/name/`), `connection-timeout` (`5000` ms) and `read-timeout` (`5000` ms). |
| `log-player-registration` | `false` | Write registrations to the log at the info level. |
| `log-player-login` | `false` | Write logins to the log at the info level. |

### ip-limit

The section `ip-limit` limits the number of accounts and players for one IP address.

| Option | Default | Description |
|--------|---------|-------------|
| `enabled` | `false` | Enable the limits of this section. |
| `max-accounts-per-ip` | `2` | Maximum number of accounts that players can register from one IP address. Registered players can always log in. `-1` for no limit. |
| `block-excess-registration` | `true` | Block a registration above the limit. With `false`, the player registers and the operators get a message. |
| `notify-admins` | `true` | Send a message to operators with level 3 or more when an IP address goes above the limit. |
| `exempt-ips` | `["127.0.0.1", "localhost"]` | IP addresses without limits. |
| `cache-expiry-seconds` | `300` | Time in seconds to keep the number of accounts of an IP address in memory. |
| `max-concurrent-sessions-per-ip` | `-1` | Maximum number of players on the server from one IP address. The server checks this limit at the join. `-1` for no limit. |
| `exempt-online-players` | `false` | Premium players with `premium-auto-login` are exempt from `max-concurrent-sessions-per-ip`. |

## storage.conf

| Option | Default | Description |
|--------|---------|-------------|
| `database-type` | `sqlite` | `sqlite`, `mysql`, `mongodb` or `postgresql`. |
| `sqlite` | `sqlite-path="EasyAuth/easyauth.db"`, `sqlite-table=easyauth` | The path is relative to the server folder. |
| `mysql` | `mysql-host=localhost`, `mysql-user=root`, `mysql-password=password`, `mysql-database=easyauth`, `mysql-table=easyauth` | |
| `mongodb` | `mongodb-connection-string="mongodb://username:password@host:port/?options"`, `mongodb-database=easyauth` | See the [connection string documentation](https://www.mongodb.com/docs/manual/reference/connection-string/). |
| `postgresql` | `pg-host="localhost:5432"`, `pg-user=postgres`, `pg-password=password`, `pg-database=easyauth`, `pg-table=easyauth` | |

When a value has special characters, put the value in double quotes.

## translation.conf

See [Translations](EasyAuth-Translations).

## technical.conf

The file keeps the hashed global password (`global-password`). `/auth setGlobalPassword` sets this value.
