# Temporary teleport to spawn on join

Starting from `1.4.2`, the mod supports hiding players' original coordinates, to prevent coordinate / base leaking.

The feature can be enabled / disabled in config, under the name `hide-player-coords` in `main.conf`.

To set the spawn point, where de-authenticated users will be teleported to (**temporarily**), you can use command
`/auth setSpawn <dimension id> <x> <y> <z> [<yaw> <pitch>]`, where `dimension id` is, for example, `minecraft:overworld`.
`<x> <y> <z>` is a block position. Without `<yaw> <pitch>`, the yaw is `90` and the pitch is `0`.
The command writes the location to `world-spawn` in `main.conf`, and sets `hide-player-coords` to `true`.

If you do not want to type in coordinates, you can just stand on the spawn point and use `/auth setSpawn`, which will set it to your current location and rotation.


The video below is showing the example

[[/img/EasyAuth/coordinate_hiding.gif|Cannot load gif.]]
