# Glowing Torchflower

Makes the torchflower emit light at every growth stage, and while potted.

Works better when installed on both the server and the client.

## Light levels

| Block              | Light level |
|--------------------|-------------|
| Torchflower        | 12          |
| Potted torchflower | 14          |
| Crop, first stage  | 3           |
| Crop, second stage | 7           |
| Crop, fully grown  | 12          |

## Settings

The config file is at `<game directory>/config/GlowingTorchflower/main.conf`.
Light levels range from 0 to 15. The mod corrects values outside this range
when it loads the config. Changes apply on game restart.

| Setting                         | Default | Description                                       |
|---------------------------------|---------|---------------------------------------------------|
| `torchflower-brightness`        | 12      | Fully grown torchflower and the final crop stage  |
| `torchflower-pot-brightness`    | 14      | Torchflower in a flower pot                       |
| `torchflower-stage1-brightness` | 3       | First crop growth stage                           |
| `torchflower-stage2-brightness` | 7       | Second crop growth stage                          |
| `config-version`                | 1       | Internal, used for config migration. Do not edit. |

## Supported versions

- Fabric: 1.19.4, 1.20 - 1.21.1, 1.21.2 - 1.21.11, 26.1, 26.2+
- NeoForge: 1.21 - 1.21.1, 1.21.2 - 1.21.11, 26.1, 26.2+
- Forge: 1.20.1

## Links

- [GitHub](https://github.com/NikitaCartes/Glowing-Torchflower)
- [Modrinth](https://modrinth.com/mod/glowing-torchflower)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/glowing-torchflower)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.4.3] - 2026-12-17

#### Added

- Forge 1.20.1 support.

### [1.4.2] - 2026-12-11

#### Added

- Minecraft 26.3 and 26.4 support.

#### Fixed

- Brightness values outside 0 - 15 are corrected when the config loads.

### [1.4.1] - 2026-08-16

#### Added

- Builds of the current version for Fabric 1.19.4 - 1.21.11 and 26.1, and for NeoForge 1.21 - 1.21.11 and 26.1.

### [1.4.0] - 2026-07-04

#### Added

- NeoForge support for Minecraft 26.2.

### [1.3.0] - 2024-12-29

#### Added

- Minecraft 26.1 (2026-04-19) and 26.2 (2026-06-19) support.

#### Fixed

- A game crash at start when the config file could not be read ([#6](https://github.com/NikitaCartes/Glowing-Torchflower/issues/6)).
- With Glowing Eyeblossom installed, the config file used the wrong template ([#7](https://github.com/NikitaCartes/Glowing-Torchflower/issues/7)).

### [1.2.0] - 2024-11-29

#### Added

- The config file `config/GlowingTorchflower/main.conf` to change the brightness.

### [1.1.0] - 2024-07-02

#### Added

- Minecraft 1.21.2 and 1.21.3 support (2024-10-27).

#### Fixed

- Compatibility issues with Wilder Wild and Cobblemon.

### [1.0.0] - 2023-02-16

#### Added

- First release for Fabric 1.19.4. Builds for 1.20 - 1.21 followed in 2023 and 2024.
