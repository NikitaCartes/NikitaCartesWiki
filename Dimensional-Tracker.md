# Dimensional Tracker

Colors player nicknames based on the dimension they are in, using vanilla
scoreboard teams. Server-side only — no client installation required.

Optionally exposes the current dimension as text placeholders (Fabric only,
requires [Text Placeholder API](https://modrinth.com/mod/placeholder-api)).

## Default colors

| Dimension  | Team                    | Color  |
|------------|-------------------------|--------|
| Overworld  | `dimTracker.overworld`  | Green  |
| The Nether | `dimTracker.the_nether` | Red    |
| The End    | `dimTracker.the_end`    | Purple |

The three teams are created automatically on first server start.

## Teams

The mod moves each player into the `dimTracker.<dimension>` team for their
current dimension every tick they change. To customize:

- Change a team's color, prefix or suffix with the vanilla
  [`/team` command](https://minecraft.wiki/w/Commands/team).
- Add support for a modded dimension by creating a team named
  `dimTracker.<dimension_name>` (the path part of the dimension id).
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

### Placeholder entries

Each dimension can define `color`, `name` and `id`, keyed by the dimension
path. These feed the placeholders. Defaults:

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

## Supported versions

- Fabric: 1.20 - 1.20.6, 1.21 - 1.21.10, 1.21.11, 26.1, 26.2+
- NeoForge: 1.21 - 1.21.10, 1.21.11, 26.1, 26.2+
- Placeholders are available on Fabric only.

## Links

- [GitHub](https://github.com/NikitaCartes/DimensionalTracker)
- [Modrinth](https://modrinth.com/mod/dimensionaltracker)
- [CurseForge](https://legacy.curseforge.com/minecraft/mc-mods/dimensional-tracker)
- [Discord](https://discord.gg/UY4nhvUzaK)
