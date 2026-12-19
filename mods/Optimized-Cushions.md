# Optimized Cushions

Makes cushions cheaper to render on the client and cheaper to tick and track on the server. In vanilla Minecraft 26.3, a cushion is an entity.

The mod works on the client only, on the server only, or on both. Each side applies its own optimizations. Gameplay does not change: sitting, breaking, sounds, particles, drops and saves stay vanilla.

On Minecraft versions before 26.3, the mod optimizes the cushions of [Cushion-Backport](https://modrinth.com/mod/cushions-backport) and [Vanilla Backport](https://modrinth.com/mod/vanillabackport).

![Cushions](https://raw.githubusercontent.com/NikitaCartes/Optimized-Cushions/master/images/example.png)

## Client

The client bakes each cushion into the chunk mesh, so that the cushion renders as part of the terrain:

- With Sodium, the cushions go into the Sodium chunk meshes
- A cushion that is glowing, on fire or invisible renders as a vanilla entity
- The name tag of a named cushion and the F3 + B hitbox render the vanilla way
- Cushion textures from resource packs apply to baked cushions.

## Server

The server moves cushions without passengers out of the entity tracker and the entity tick list:

- One loop ticks all cushions without passengers
- When a player sits on a cushion, or `/ride` puts an entity on the cushion, the cushion goes back to the vanilla code
- The server sends cushions to players up to 32 chunks away, limited by the view distance. Vanilla uses 10 chunks.

## Compatibility

- The mod does not change the network protocol or the save format. The client part works on vanilla servers, and the server part works with vanilla clients
- On Minecraft 26.3 and 26.4, the client part turns off when Optimised Block Entities is installed. The server part still works
- On Fabric 1.20.1, the client part turns off when Sodium is installed.

## Trade-offs

- A change to a cushion (place, break, dye, teleport) shows when the chunk section is built again, not at once
- Baked cushion textures use mipmaps at a distance, like block textures
- For a moving player, the server checks which cushions to send once per block of movement or once per second. A cushion at the edge of the tracking range can appear one block later than in vanilla.

## Settings

None.

## Supported versions

- Fabric: 1.20.1, 1.21.1, 1.21.11, 26.1.2, 26.2, 26.3, 26.4
- NeoForge: 1.21.1, 1.21.11, 26.1.2, 26.2, 26.3, 26.4
- Versions before 26.3 require Cushion-Backport or Vanilla Backport
- Fabric requires [Fabric API](https://modrinth.com/mod/fabric-api).

## Links

- [GitHub](https://github.com/NikitaCartes/Optimized-Cushions)
- [Modrinth](https://modrinth.com/mod/optimized-cushions)
- [CurseForge](https://www.curseforge.com/minecraft/mc-mods/optimized-cushions)
- [Discord](https://discord.gg/UY4nhvUzaK)

## Changelog

### [1.3.3] - 2026-12-11

#### Added

- Minecraft 26.4 support.

### [1.3.2] - 2026-11-28

#### Fixed

- A white cushion in the first frame after placement.

### [1.3.1] - 2026-11-24

#### Changed

- Baked cushions use mipmaps on Minecraft versions before 1.21.11.

#### Fixed

- Cushions flickered with Sodium.
- Cushions flickered on Minecraft 1.20.1.
- A cushion disappeared when all other blocks of its chunk section were removed.

### [1.3.0] - 2026-11-16

#### Added

- Support for the cushions of Vanilla Backport.

#### Fixed

- Compatibility with Very Many Players.

### [1.2.0] - 2026-10-11

#### Fixed

- A crash when Litematica loaded a schematic with cushions.

### [1.1.0] - 2026-10-10

#### Changed

- The server sends cushions to players up to 32 chunks away, limited by the view distance. Vanilla uses 10 chunks.

### [1.0.0] - 2026-09-19

#### Added

- Minecraft 26.3 support.
- NeoForge support.
- Sodium support.
- Builds for Fabric 1.20.1, 1.21.1, 1.21.11, 26.1.2 and 26.2, and NeoForge 1.21.1, 1.21.11, 26.1.2 and 26.2, with Cushion-Backport.

#### Changed

- The client part turns off when Optimised Block Entities is installed.

### [0.1.0] - 2026-07-10

#### Added

- First release for Fabric 26.3-snapshot-3.
