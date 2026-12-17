# EasyAuth

Authentication mod for offline and online servers. Players register and log in with a password.
Until authentication, a player cannot move, chat, use commands or use the inventory.
Players with a paid Minecraft account can skip the authentication. Server-side only.

## Pages

- [Config](EasyAuth-Config)
- [Permissions](EasyAuth-Permissions)
- [AutoLogin of Mojang accounts](EasyAuth-AutoLogin-Mojang-accounts)
- [Premium nickname migration](EasyAuth-Premium-nickname-migration)
- [Sessions](EasyAuth-Sessions)
- [Global password](EasyAuth-Global-password)
- [Coordinate hiding](EasyAuth-Coordinate-Hiding)
- [Portal rescue](EasyAuth-Portal-Rescue)
- [Translations](EasyAuth-Translations)
- [Username restriction](EasyAuth-Username-Restriction)
- [Changelog](EasyAuth-Changelog)

## LuckPerms integration

- LuckPerms contexts:
    - `easyauth:authenticated`: `true` if the player is authenticated
    - `easyauth:online_account`: `true` if the player uses a Mojang account
- [Permissions](EasyAuth-Permissions)

## Player commands

* `/login <password>`, `/l <password>` - logs in the player
* `/logout` - de-authenticates the player and ends the [session](EasyAuth-Sessions). Not available for players that skip the authentication, for example premium players with `premium-auto-login`
* `/register <password> <password>`, `/reg <password> <password>` - registers the player
  * With a single-use [global password](EasyAuth-Global-password): `/register <global password> <password> <password>`
  * With a global password that is not single-use, `/register` is not available
* `/account` - manages your account
  * `unregister <password>` - deletes your account
  * `changePassword <old password> <new password>` - changes your password  
    **Note**: As a password you can use `singleWord`, `words_with_underscores`, `"quoted phrase"` or `"phrase with &$@#"`
  * `online <password> [confirm]` - marks your account as online. Without `true` as `confirm`, the command shows a warning
* `/claim` - takes the nickname from an offline account and starts with a new player, see [Premium nickname migration](EasyAuth-Premium-nickname-migration). Not released yet: available in the version after 3.5.3.
* `/migrate <new nickname> <password>` - moves an offline account that lost its nickname to a new nickname, see [Premium nickname migration](EasyAuth-Premium-nickname-migration). Not released yet: available in the version after 3.5.3.

## Admin commands (require op privileges)

* `/auth` - admin command
    * `reload` - reloads the config
    * `setGlobalPassword <password> [singleUse]` - sets the [global password](EasyAuth-Global-password) for the server. `singleUse` sets `single-use-global-password`, default `false`
    * `setSpawn` `[<dimension id> <x> <y> <z> [<yaw> <pitch>]]` - sets the [spawn](EasyAuth-Coordinate-Hiding), where players are teleported temporarily during the login process. The command also sets `hide-player-coords` to `true`
    * `remove <username>` - removes the account of the player from the database. When the player is on the server, the server kicks the player
    * `update <username> <password>` - updates the password of the player
    * `register <username> <password>` - creates the account of the player
    * `list` - prints all registered players
    * `getPlayerInfo <username>` - prints the player info
    * `getOnlinePlayers` - prints info about the players on the server
    * `markAsOffline <username>` - marks the player as an offline player
    * `markAsOnline <username>` - marks the player as an online player
    * `setUuid <username> <uuid>` - sets a forced UUID. The player gets this UUID in place of the offline or the premium UUID. When the player is on the server, the server kicks the player
    * `clearUuid <username>` - removes the forced UUID. When the player is on the server, the server kicks the player
    * `getUuid <username>` - prints the offline UUID, the forced UUID and the UUID of the player on the server

## Settings

The config files are in `config/EasyAuth/`. See [Config](EasyAuth-Config).

## Supported versions

- Fabric: 1.19.4, 1.20 - 1.20.1, 1.20.2, 1.20.3 - 1.20.4, 1.20.5 - 1.20.6, 1.21 - 1.21.1, 1.21.2 - 1.21.3, 1.21.4, 1.21.5, 1.21.6 - 1.21.8, 1.21.9 - 1.21.10, 1.21.11, 26.1, 26.2, 26.3, 26.4+
- NeoForge: 1.21 - 1.21.1, 1.21.2 - 1.21.3, 1.21.4, 1.21.5, 1.21.6 - 1.21.8, 1.21.9 - 1.21.10, 1.21.11, 26.1, 26.2, 26.3, 26.4+
- Fabric needs [Fabric API](https://modrinth.com/mod/fabric-api).
- Floodgate and Vanish integrations are available on Fabric only.

## Links

- [GitHub](https://github.com/NikitaCartes/EasyAuth)
- [Modrinth](https://modrinth.com/mod/easyauth)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/easyauth)
- [Discord](https://discord.gg/UY4nhvUzaK)
