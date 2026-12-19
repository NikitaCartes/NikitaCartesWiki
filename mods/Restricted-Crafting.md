# Restricted Crafting

Restricts crafting with LuckPerms permissions, for players and for the Crafter block. Server-side only.

The mod requires [LuckPerms](https://luckperms.net/). On Fabric, the mod also requires [Fabric API](https://modrinth.com/mod/fabric-api).

![Restricted Crafting](https://raw.githubusercontent.com/NikitaCartes/Restricted-Crafting/stonecutter/screenshot.png)

## Player permissions

To stop a player from crafting, set one of these permissions to `false`:

| Permission                           | Effect when `false`                                                     |
|--------------------------------------|-------------------------------------------------------------------------|
| `restricted-crafting.<recipe_id>`    | Blocks one crafting recipe. Other recipes for the same item still work. |
| `restricted-crafting.item.<item_id>` | Blocks every crafting recipe that makes the item.                       |

For example, `restricted-crafting.minecraft:iron_ingot_from_nuggets` blocks one recipe. `restricted-crafting.item.minecraft:iron_ingot` blocks all crafting recipes for iron ingots.

The rules for these permissions are:

- Only the value `false` blocks a recipe. The value `true` and an unset permission allow the recipe
- A blocked recipe gives no result in the crafting grid, and the recipe book does not show it
- The mod checks crafting recipes only. Smelting, stonecutting and smithing do not change
- When LuckPerms has no data for a player (for example a fake player), the permissions of the `default` group apply.

Special recipes (firework rocket, map cloning, book cloning, armor dyeing, banner duplication) make their result at craft time. These recipes have no `restricted-crafting.item` permission. Block them by recipe ID.

## Crafter permissions

The Crafter reads its permissions from the LuckPerms group `default`:

| Permission                                   | Effect when `false` in the `default` group              |
|----------------------------------------------|---------------------------------------------------------|
| `restricted-crafting.crafter.<recipe_id>`    | The Crafter does not craft this recipe.                 |
| `restricted-crafting.crafter.item.<item_id>` | The Crafter does not craft any recipe for the item.     |

## Command

`/restrictedcrafting dump` writes the file `<game directory>/restricted-crafting/permissions.txt`. The command needs operator level 4. The file contains two tables:

- Each permission node of the mod, with its value in the `default` group: `true`, `false` or `undefined`
- Each item, with the crafting recipes that make the item.

Recipe IDs are also in [misode/mcmeta](https://github.com/misode/mcmeta/tree/data-json/data/minecraft/recipe).

At server start and after `/reload`, the mod sends all its permission nodes to LuckPerms, so that LuckPerms can suggest them. Recipes from datapacks get their nodes after `/reload`. After `/reload`, blocked recipes also go out of the recipe books of online players.

## Settings

None. All settings are in LuckPerms.

## Supported versions

- Fabric: 1.21, 1.21.1, 1.21.2 - 1.21.10, 1.21.11, 26.1 - 26.3, 26.4
- NeoForge: 1.21, 1.21.1, 1.21.2 - 1.21.10, 1.21.11, 26.1 - 26.3, 26.4

## Links

- [GitHub](https://github.com/NikitaCartes/restricted-crafting)
- [Modrinth](https://modrinth.com/mod/restricted-crafting)
- [CurseForge](https://legacy.curseforge.com/minecraft/mc-mods/restricted-crafting)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.0.2] - 2026-12-11

#### Added

- Minecraft 26.4 support.

#### Fixed

- An error in the permission check when LuckPerms had no data for a player. The `default` group now applies to such a player.

### [1.0.1] - 2026-11-16

#### Changed

- The values in the `/restrictedcrafting dump` file changed from `allow`, `deny` and `unset` to `true`, `false` and `undefined`.

### [1.0.0] - 2026-10-14

#### Added

- NeoForge support.
- Minecraft 1.21, 1.21.11 and 26.1 - 26.3 support.
- The permissions `restricted-crafting.item.<item_id>` and `restricted-crafting.crafter.item.<item_id>`.
- The command `/restrictedcrafting dump`.

#### Changed

- The permission nodes cover crafting recipes only.
- `/reload` sends the permission nodes of datapack recipes to LuckPerms.
- `/reload` removes blocked recipes from the recipe books of online players.

#### Removed

- The `fabric-permissions-api` dependency. The mod reads LuckPerms directly.

### [0.7.0] - 2025-07-09

#### Changed

- At server start, the mod sends the permission nodes of all recipes to LuckPerms, so that LuckPerms can suggest them.

### [0.6.0] - 2025-06-01

#### Added

- First release for Fabric 1.21.1 - 1.21.10, with the permissions `restricted-crafting.<recipe_id>` and `restricted-crafting.crafter.<recipe_id>`.
