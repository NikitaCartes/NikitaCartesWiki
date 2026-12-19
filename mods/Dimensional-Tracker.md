# Dimensional Tracker

Colors player nicknames based on the dimension they are in, using vanilla
scoreboard teams. Server-side only — no client installation required.

Optionally exposes the current dimension as text placeholders (Fabric only,
requires [Text Placeholder API](https://modrinth.com/mod/placeholder-api)) and
counts the time each player spends in each dimension (Fabric only, requires
[Polymer](https://modrinth.com/mod/polymer)).

## Default colors

| Dimension  | Team                    | Color       |
|------------|-------------------------|-------------|
| Overworld  | `dimTracker.overworld`  | Dark green  |
| The Nether | `dimTracker.the_nether` | Dark red    |
| The End    | `dimTracker.the_end`    | Dark purple |

## Teams

The mod moves each player into the `dimTracker.<dimension>` team for their
current dimension when they join, respawn or change dimension. When the team
does not exist, the mod creates it. The three vanilla teams get the colors
above. Teams of other dimensions get no color.

The team name is built from the dimension id:

- The `minecraft` namespace is dropped: `minecraft:overworld` becomes `dimTracker.overworld`
- Other namespaces are joined with `_`, and `/` becomes `_`: `mymod:arena` becomes `dimTracker.mymod_arena`, `mymod:deep/dark` becomes `dimTracker.mymod_deep_dark`.

To customize:

- Change a team's color, prefix or suffix with the vanilla
  [`/team` command](https://minecraft.wiki/w/Commands/team). The mod does not
  overwrite these changes.
- To opt a player out of tracking, put them in any team **not** named
  `dimTracker.*` — the mod leaves those players alone.

## Settings

The config file is created on first launch at
`<game directory>/config/DimensionalTracker.properties`. Changes take effect
after a restart.

| Option                | Default | Description                                                                             |
|-----------------------|---------|-----------------------------------------------------------------------------------------|
| `enable-teams`        | `true`  | Track players and assign them to `dimTracker.<dimension>` teams.                        |
| `enable-placeholders` | `true`  | Register the placeholders below. Fabric + Text Placeholder API only; ignored otherwise. |
| `enable-time-stats`   | `true`  | Register the time statistics below. Fabric + Polymer only; ignored otherwise.           |

### Dimension entries

Each dimension can define `color`, `name` and `id`, keyed by the dimension
part of the team name (`overworld`, `the_nether`, `mymod_arena`). These feed
the placeholders and the names of the time statistics. Defaults:

```properties
overworld.color=#00AA00
overworld.name=Overworld
overworld.id=minecraft:overworld

the_nether.color=#AA0000
the_nether.name=The Nether
the_nether.id=minecraft:the_nether

the_end.color=#AA00AA
the_end.name=The End
the_end.id=minecraft:the_end
```

Add a block with the same `<dimension>.color/.name/.id` pattern for any other
dimension you want to expose.

## Placeholders (Fabric only)

Requires [Text Placeholder API](https://modrinth.com/mod/placeholder-api).

| Placeholder                               | Returns                                    |
|-------------------------------------------|--------------------------------------------|
| `%dimensional-tracker:dimension_color%`   | The `color` of the player's dimension      |
| `%dimensional-tracker:dimension_name%`    | The `name` of the player's dimension       |
| `%dimensional-tracker:dimension_id%`      | The `id` of the player's dimension         |

## Time statistics (Fabric only)

Requires [Polymer](https://modrinth.com/mod/polymer).

The mod adds one statistic "Time in &lt;name&gt;" for each dimension in the
config file. The statistic counts the time that each player spends in that
dimension.

- Scoreboard criterion: `minecraft.custom:dimensionaltracker.time_<dimension>`, for example `minecraft.custom:dimensionaltracker.time_the_nether`
- To see the values, use `/polymer stats minecraft:custom` or a scoreboard objective with the criterion above
- To count a non-vanilla dimension, add `<dimension>.name` to the config file.

## Supported versions

- Fabric: 1.20 - 1.21.10, 1.21.11, 26.1, 26.2+
- NeoForge: 1.21 - 1.21.10, 1.21.11, 26.1, 26.2+
- Forge: 1.20.1
- Placeholders and time statistics are available on Fabric only.

## Links

- [GitHub](https://github.com/NikitaCartes/DimensionalTracker)
- [Modrinth](https://modrinth.com/mod/dimensionaltracker)
- [CurseForge](https://legacy.curseforge.com/minecraft/mc-mods/dimensional-tracker)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.7.1] - 2026-12-17

#### Added

- "Time in &lt;dimension&gt;" statistics on Fabric with [Polymer](https://modrinth.com/mod/polymer), and the option `enable-time-stats`.
- Forge 1.20.1 support.

### [1.6.1] - 2026-12-11

#### Added

- Minecraft 26.4 support.

#### Fixed

- Placeholders failed with `IllegalAccessError` on Fabric 1.21 - 1.21.10.

### [1.6.0] - 2026-10-04

#### Added

- Minecraft 26.3 support.

#### Changed

- Team names of non-vanilla dimensions include the namespace: `mymod:arena` uses `dimTracker.mymod_arena`.
- The mod creates a deleted or missing team again when a player enters its dimension, and keeps manual color changes.

#### Fixed

- Placeholders read the player dimension outside the server thread (Fabric).

### [1.5.1] - 2026-08-16

#### Added

- Builds for Fabric 1.20 - 1.21.11 and NeoForge 1.21 - 1.21.11.

### [1.5.0] - 2026-04-19

#### Added

- Minecraft 26.1 and 26.2 support.
- NeoForge support.

### [1.4.1] - 2025-03-09

#### Fixed

- A conflict of the mixin config file name with other mods.

### [1.4.0] - 2025-03-06

#### Added

- Placeholders for [Text Placeholder API](https://modrinth.com/mod/placeholder-api).
- The config file `config/DimensionalTracker.properties` with `enable-teams`, `enable-placeholders` and the dimension entries.

#### Changed

- The minimum Minecraft version is 1.21.

### [1.3.0] - 2024-01-28

#### Fixed

- A player who moves to a dimension without a team leaves the old `dimTracker.*` team.

### [1.2.0] - 2023-11-27

#### Added

- Support for non-vanilla dimensions: create a team `dimTracker.<dimension>`.

#### Changed

- The teams `dimTracker.nether` and `dimTracker.end` are renamed to `dimTracker.the_nether` and `dimTracker.the_end`.
- Teams stay after a server stop, and players in other teams are left alone.

### [1.1.0] - 2023-11-21

#### Fixed

- A rare `ConcurrentModificationException`.

### [1.0.0] - 2023-11-19

#### Added

- First release for Fabric 1.20 - 1.20.2.
