Starting from `1.3.3`, the mod supports player sessions. The timeout can be edited in config, under the name `session-timeout` in `main.conf`.  
Default value is `86400` (seconds, 24 hours). Set the option to `-1` to disable sessions completely.

## What are sessions?

Logging in every time can be a bit painful, so the mod checks the last and the current IP address of the player when the player joins the server.
If the IP address is the same and the session has not expired yet, the player is logged in automatically.

EasyAuth saves the IP address at each login or registration.
The session time counts from the last login, registration or leave of the authenticated player.
`/logout` ends the session.
Sessions do not apply to contested and displaced sessions of the [Premium nickname migration](EasyAuth-Premium-nickname-migration).

The video below is showing the example

[[/img/EasyAuth/session_showcase.gif|Cannot load gif.]]
