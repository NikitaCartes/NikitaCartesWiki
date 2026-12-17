# Personal Borders

Gives each player a personal world border for each dimension, set with LuckPerms permissions. Server-side only.

The mod requires [LuckPerms](https://luckperms.net/). On Fabric, the mod also requires [Fabric API](https://modrinth.com/mod/fabric-api).

![Personal border](https://raw.githubusercontent.com/NikitaCartes/Personal-Borders/stonecutter/screenshot.png)

## Permissions

The mod reads four permission nodes:

| Permission                    | Dimension                          |
|-------------------------------|------------------------------------|
| `personal-borders`            | Overworld, the Nether and the End  |
| `personal-borders.overworld`  | Overworld                          |
| `personal-borders.the_nether` | The Nether                         |
| `personal-borders.the_end`    | The End                            |

The rules for these nodes are:

- A node applies only when its value is `true`
- A dimension node replaces `personal-borders` in its dimension
- Without a node that applies, a dimension uses its vanilla world border
- Dimensions from other mods always use their vanilla world border.

## Contexts

The contexts of a node set the border. The names follow the vanilla [`/worldborder` command](https://minecraft.wiki/w/Commands/worldborder).

| Context            | Values                         | Description                                                            |
|--------------------|--------------------------------|------------------------------------------------------------------------|
| `center.x`         | -29999984 to 29999984          | X coordinate of the border center.                                     |
| `center.z`         | -29999984 to 29999984          | Z coordinate of the border center.                                     |
| `distance`         | 1 to 59999968                  | Size of the border (diameter) in blocks.                               |
| `warning.distance` | Whole number, 0 or more        | Distance from the border, in blocks, at which the screen turns red.    |
| `warning.time`     | Whole number, 0 or more        | Warning time in seconds.                                               |
| `damage.amount`    | 0 or more                      | Damage per second for each block outside the safe zone.                |
| `damage.buffer`    | 0 or more                      | Size of the safe zone outside the border, in blocks.                   |

A context that is missing gets its value from the fallback border:

- For `personal-borders`, the fallback border is the vanilla Overworld border
- For a dimension node, the fallback border is the `personal-borders` border when that node applies. Otherwise the fallback border is the vanilla border of the dimension.

A context with a value that is not a number or is out of range also gets the fallback value. The server log then shows a warning.

The center coordinates are the same numbers in every dimension. The mod does not divide or multiply the Nether center by 8.

Example:

```
/lp group default permission set personal-borders true center.x=100 center.z=0 distance=38
/lp group default permission set personal-borders.the_nether true distance=500
```

![LuckPerms example](https://raw.githubusercontent.com/NikitaCartes/Personal-Borders/stonecutter/luckperms.png)

## Template nodes

At server start, the mod adds the four nodes to the LuckPerms group `default` when they are missing. The value of these nodes is `false`, and their contexts copy the vanilla Overworld border. To turn on a border, set a node to `true` and change its contexts.

## Border effects

A personal border acts like the vanilla world border for its player:

- The player cannot cross the border. Vehicles with the player inside, projectiles of the player and pets of the player also stop at the border
- The player takes damage outside the border
- The player cannot use blocks outside the border, and cannot interact with or attack entities outside the border
- Bed placement and dismounting do not put the player outside the border
- When the world spawn is outside the border, the player spawns on the top block at the border center
- Nether portals link and generate inside the border
- The End exit portal puts the player inside the Overworld border.

A change in LuckPerms applies at once. A change to a player updates that player. A change to a group updates all online players.

## Settings

None. All settings are in LuckPerms.

## Supported versions

- Fabric: 1.21 - 1.21.1, 1.21.2 - 1.21.4, 1.21.5, 1.21.6 - 1.21.8, 1.21.9 - 1.21.11, 26.1, 26.2, 26.3, 26.4
- NeoForge: 1.21 - 1.21.1, 1.21.2 - 1.21.4, 1.21.5, 1.21.6 - 1.21.8, 1.21.9 - 1.21.11, 26.1, 26.2, 26.3, 26.4

## Links

- [GitHub](https://github.com/NikitaCartes/Personal-Borders)
- [Modrinth](https://modrinth.com/mod/personal-borders)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/personal-borders)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### 1.2.0 (2026-12-11)

- Added Minecraft 26.4 support
- Changed: a context with an invalid or out-of-range value falls back for that context only, with a warning in the server log
- Removed the multiplication of the Nether border center by 8. The center is now the same number in every dimension
- Changed the Nether and the End to use their own vanilla border when no node applies.

### 1.1.0 (2026-10-14)

- Added NeoForge support
- Added Minecraft 1.21, 1.21.11 and 26.1 - 26.3 support
- Fixed server stalls when a player joined
- Fixed players without a personal border not getting the changes of `/worldborder`
- Fixed the border not being sent again after a dimension change
- Fixed the End exit portal, which used the End border instead of the Overworld border
- Changed the template nodes: the mod now adds each missing node, also when other `personal-borders` nodes exist.

### 1.0.0 (2025-02-17)

- First release for Fabric 1.21.1 and 1.21.2 - 1.21.4
- Added Minecraft 1.21.5 (2025-03-30), 1.21.6 - 1.21.8 (2025-06-29) and 1.21.9 - 1.21.10 (2025-10-19) support.
