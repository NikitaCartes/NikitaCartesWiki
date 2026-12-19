# Glowing Eyeblossom

Makes the Eyeblossom emit light. The brightness of each state is configurable.

Works better when installed on both the server and the client.

## Default light levels

| State                             | Light level |
|-----------------------------------|-------------|
| Open eyeblossom                   | 4           |
| Open eyeblossom in a flower pot   | 13          |
| Closed eyeblossom                 | 1           |
| Closed eyeblossom in a flower pot | 3           |

## Settings

The config file is created on first launch at
`<game directory>/config/GlowingEyeblossom/main.conf`.

| Option                                     | Default | Description                             |
|--------------------------------------------|---------|-----------------------------------------|
| `open-eyeblossom-brightness`               | 4       | Open eyeblossom                         |
| `closed-eyeblossom-brightness`             | 1       | Closed eyeblossom                       |
| `open-eyeblossom-flowerpot-brightness`     | 13      | Open eyeblossom in a flower pot         |
| `closed-eyeblossom-flowerpot-brightness`   | 3       | Closed eyeblossom in a flower pot       |
| `config-version`                           | 1       | Used for config migration. Do not edit. |

Light levels range from `0` (no light) to `15` (brightest). The mod corrects
values outside this range when it loads the config. Changes take effect after a
restart.

## Supported versions

- Fabric: 1.21.4 - 1.21.11, 26.1, 26.2+
- NeoForge: 1.21.4 - 1.21.11, 26.1, 26.2+

## Links

- [GitHub](https://github.com/NikitaCartes/Glowing-Eyeblossom)
- [Modrinth](https://modrinth.com/mod/glowing-eyeblossom)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/glowing-eyeblossom)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.4.2] - 2026-12-11

#### Added

- Minecraft 26.3 and 26.4 support.

#### Fixed

- Brightness values outside 0 - 15 are corrected when the config loads.

### [1.4.1] - 2026-08-16

#### Added

- NeoForge 1.21.4 - 1.21.11 and 26.1 support.

### [1.4.0] - 2026-07-04

#### Added

- NeoForge support for Minecraft 26.2.

### [1.3.0] - 2024-12-29

#### Added

- Minecraft 26.1 (2026-04-19) and 26.2 (2026-06-19) support.

#### Fixed

- With Glowing Torchflower installed, the mod could load the wrong default config.

### [1.2.0] - 2024-11-29

#### Added

- First release for Fabric 1.21.4, with configurable brightness. The GitHub release of this version is named 1.0.0.
