# EasyWhitelist

Changes the whitelist, the ban list and the operator list from UUID-based to name-based, so that these lists work on offline-mode servers. Server-side only.

On Fabric, the mod requires [Fabric API](https://modrinth.com/mod/fabric-api).

## Name-based lists

The server finds a player in `whitelist.json`, `banned-players.json` and `ops.json` by the player name, not by the UUID:

- The name comparison is case-sensitive. `Steve` and `steve` are two different players
- A player who changes their name does not match the old entry any more
- Each entry must still contain a `uuid` and a `name`. The `uuid` must have the correct format, but any value is accepted
- IP bans do not change.

Example entry:

```json
{
  "uuid": "01234567-89ab-def0-1234-56789abcdef0",
  "name": "NikitaCartes"
}
```

## Commands

Each command takes one name and stores the name exactly as typed. When the player is online, the entry gets the UUID of that player. Otherwise the entry gets the offline-mode UUID of the name.

| Command                        | Permission                                    | Operator level | Description                                       |
|--------------------------------|-----------------------------------------------|----------------|---------------------------------------------------|
| `/easywhitelist add <name>`    | `easywhitelist.commands.easywhitelist.add`    | 3              | Adds the name to the whitelist.                   |
| `/easywhitelist remove <name>` | `easywhitelist.commands.easywhitelist.remove` | 3              | Removes the name from the whitelist.              |
| `/easyban <name> [<reason>]`   | `easywhitelist.commands.easyban`              | 3              | Bans the name and kicks the player when online.   |
| `/easypardon <name>`           | `easywhitelist.commands.easypardon`           | 3              | Removes the name from the ban list.               |
| `/easyop <name>`               | `easywhitelist.commands.easyop`               | 4              | Adds the name to the operator list.               |
| `/easydeop <name>`             | `easywhitelist.commands.easydeop`             | 4              | Removes the name from the operator list.          |

The `/easywhitelist` command also needs `easywhitelist.commands.easywhitelist.root` (operator level 3).

The vanilla commands `/whitelist`, `/ban`, `/pardon`, `/op` and `/deop` still work.

## Permissions

Permissions work on Fabric only:

- Fabric 26.4 reads permissions through Fabric API
- Older Fabric versions read permissions through `fabric-permissions-api` when it is installed
- Without a permission mod, and on NeoForge and Forge, the operator level from the table applies.

## Settings

None.

## Supported versions

- Fabric: 1.20, 1.20.1, 1.20.2, 1.20.3, 1.20.4, 1.20.5, 1.20.6, 1.21, 1.21.1 - 1.21.8, 1.21.9, 1.21.10, 1.21.11, 26.1, 26.2, 26.3, 26.4
- NeoForge: 1.21.1 - 1.21.8, 1.21.9, 1.21.10, 1.21.11, 26.1, 26.2, 26.3, 26.4
- Forge: 1.20.1

## Links

- [GitHub](https://github.com/NikitaCartes/EasyWhitelist)
- [Modrinth](https://modrinth.com/mod/easywhitelist)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/easywhitelist)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.2.2] - 2026-12-17

#### Added

- Forge 1.20.1 support. Forge uses operator levels, not permissions.

### [1.2.1] - 2026-12-11

#### Added

- Minecraft 26.4 support.

#### Changed

- On Fabric 26.4, permissions are read through Fabric API instead of `fabric-permissions-api`. The permission names did not change.

### [1.2.0] - 2026-11-15

#### Added

- NeoForge support for Minecraft 1.21.1 - 26.3.
- Builds of the current version for Fabric 1.20 - 1.21.10.

### [1.1.4] - 2026-03-31

#### Added

- Minecraft 26.1 - 26.3 support.

### [1.1.3] - 2025-12-27

#### Changed

- The commands use the real UUID of a player who is online.

#### Fixed

- `/easyban` now kicks a banned player who is online.

### [1.1.2] - 2025-12-12

#### Added

- Minecraft 1.21.11 support.

### [1.1.1] - 2025-10-03

#### Added

- Minecraft 1.21.9 and 1.21.10 support.

### [1.1.0] - 2025-06-17

#### Added

- Minecraft 1.21.6 - 1.21.8 support.

#### Changed

- Without `fabric-permissions-api`, the commands check the operator level.

#### Removed

- The mod file no longer includes `fabric-permissions-api` or the Fabric API modules. Install Fabric API separately.

### [1.0.1] - 2022-06-07

#### Added

- Minecraft 1.19 - 1.19.4 support, and 1.20 - 1.21.5 support (2023-06-04).

#### Removed

- The Fabric API dependency. The mod file includes the Fabric API modules that it uses.

### [1.0.0] - 2021-12-30

#### Added

- Permissions for all commands.
- Minecraft 1.18.2 support.

### [0.2.0] - 2021-10-24

#### Added

- The commands `/easywhitelist remove`, `/easyban`, `/easypardon`, `/easyop` and `/easydeop`.
- Minecraft 1.18 and 1.18.1 support (2021-11-30).

### [0.1.0] - 2021-10-23

#### Added

- First release for Fabric 1.17.1, with name-based lists and the command `/easywhitelist add`.
