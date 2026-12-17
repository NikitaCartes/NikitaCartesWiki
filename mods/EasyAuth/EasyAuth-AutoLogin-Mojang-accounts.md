## What does this do?

It allows players who have Mojang accounts to bypass the authentication process.
If a player is found with the Mojang API, they are treated as an online player, meaning that their client will get the encryption request and the Mojang session check.

For more technical information, see [#23](https://github.com/samolego/SimpleAuth/issues/23).

## How to enable it?
Set `online-mode` to `true` in server.properties.
The option `premium-auto-login` in `main.conf` is `true` by default.

This creates a _mixed_ online mode server which allows players who have a Minecraft account to skip the login process. These players will have online-styled UUIDs as well.

On the other hand, players who don't own a Mojang account will be required to register/login every time they join the server, and will have offline-type UUIDs.

The option `offline-players-with-premium-nicknames` in `extended.conf` sets what happens when an offline player uses the nickname of a premium account, see [Premium nickname migration](EasyAuth-Premium-nickname-migration). Not released yet: available in the version after 3.5.3.  
With `offline-by-default=true` in `main.conf`, all new players are offline players until they run the command `/account online <password> true`.
  
Note: after marking themselves as online, they will lose villager discounts and pets, as they are based on UUID.

You can still force offline UUIDs for everyone by enabling `forced-offline-uuid` in `extended.conf`.

Note: this should be used only if you had your server running in offline mode, and you made the switch to use `premium-auto-login` AND your players already have villager discounts or pets, which are based on UUID.
Other things (advancements, playerdata) are migrated automatically, so think before enabling this.
In case an online-mode player changes username, they will lose all their stuff, unless you migrate it manually.

To force a player who has a Mojang account to being _offline_ (they will then be required to log in every time), you can run `/auth markAsOffline <username>` command.


## Invalid session
This happens when an offline player joins with the nickname of a premium account, and EasyAuth expects the premium player.
For example, the premium player joined the server before, or the Mojang API does not answer and the nickname is not registered.
To fix the error, use one of these options:
1) `/auth markAsOffline <username>` will fix that for that one player
2) With `offline-by-default=true` all new players will be treated offline until they run `/account online <password> true`
