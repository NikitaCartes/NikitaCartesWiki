## Invalid Character Kick
Minecraft player usernames must comply with certain restrictions when being set.
They can contain the following characters: `abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_`

To prevent players with strange usernames from connecting, the EasyAuth mod checks the username of each player that joins.

To check whether a certain username is valid, you can use regex, set in `extended.conf`,
`username-regexp` (default value: `^[a-zA-Z0-9_]{3,16}$`).
With `floodgate-bypass-regex=true` (default), Bedrock players from Floodgate skip this check (Fabric only).
`/migrate` also checks the new nickname with `username-regexp`.

Some websites can help with constructing regex, such as [debuggex.com](https://www.debuggex.com/r/xyvBEeM7LPnFlNit).
