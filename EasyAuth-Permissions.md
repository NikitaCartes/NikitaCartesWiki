### Permission

The permission of a command is `easyauth.commands.<command>`.
A command with subcommands (`/account`, `/auth`) has two permissions:
- `easyauth.commands.<command>.root` - permission for `/command`
- `easyauth.commands.<command>.<subcommand>` - permission only for `/command subcommand`

EasyAuth reads the permissions from these providers:
- Fabric before 26.4: [fabric-permissions-api](https://github.com/lucko/fabric-permissions-api), for example through LuckPerms
- Fabric 26.4 and later: the Fabric permission API, for example through LuckPerms
- NeoForge before 26.4: LuckPerms
- NeoForge 26.4 and later: no provider. The commands check only the vanilla operator level

Without a provider, a command uses the default value below.

On Fabric 26.4 and later, the permissions are identifiers in lowercase, for example `easyauth:commands/auth/root`.
LuckPerms reads this identifier as `easyauth.commands.auth.root` and ignores the letter case. Thus the names below stay valid.

On NeoForge before 26.4 with LuckPerms, the console, command blocks and RCON can use all commands.

### Player commands
- `/login <password>`, `/l <password>`
  - `easyauth.commands.login`
  - **Default**: true
- `/logout`
  - `easyauth.commands.logout`
  - **Default**: true
- `/register <password> <password>`, `/reg <password> <password>`
  - `easyauth.commands.register`
  - **Default**: true
- `/account`
    - `easyauth.commands.account.root`
    - **Default**: true
    - `unregister <password>`
      - `easyauth.commands.account.unregister`
      - **Default**: true
    - `changePassword <old password> <new password>`
      - `easyauth.commands.account.changePassword`
      - **Default**: true
    - `online <password> [confirm]`
      - `easyauth.commands.account.online`
      - **Default**: true
- `/claim` (not released yet: available in the version after 3.5.3)
  - `easyauth.commands.claim`
  - **Default**: true
- `/migrate <new nickname> <password>` (not released yet: available in the version after 3.5.3)
  - `easyauth.commands.migrate`
  - **Default**: true

### Admin commands (require op privileges)

- `/auth` - admin command
  - `easyauth.commands.auth.root`
  - **Default**: op-level 3
    - `reload`
        - `easyauth.commands.auth.reload`
        - **Default**: op-level 3
    * `setGlobalPassword <password> [singleUse]`
        - `easyauth.commands.auth.setGlobalPassword`
        - **Default**: op-level 4
    * `setSpawn` `[<dimension id> <x> <y> <z> [<yaw> <pitch>]]`
        - `easyauth.commands.auth.setSpawn`
        - **Default**: op-level 3
    * `remove <username>`
        - `easyauth.commands.auth.remove`
        - **Default**: op-level 3
    * `update <username> <password>`
        - `easyauth.commands.auth.update`
        - **Default**: op-level 3
    * `register <username> <password>`
        - `easyauth.commands.auth.register`
        - **Default**: op-level 3
    * `list`
        - `easyauth.commands.auth.list`
        - **Default**: op-level 3
    * `getPlayerInfo <username>`
        - `easyauth.commands.auth.getPlayerInfo`
        - **Default**: op-level 3
    * `getOnlinePlayers`
        - `easyauth.commands.auth.getOnlinePlayers`
        - **Default**: op-level 3
    * `markAsOffline <username>`
        - `easyauth.commands.auth.markAsOffline`
        - **Default**: op-level 3
    * `markAsOnline <username>`
        - `easyauth.commands.auth.markAsOnline`
        - **Default**: op-level 3
    * `setUuid <username> <uuid>`
        - `easyauth.commands.auth.setUuid`
        - **Default**: op-level 4
    * `clearUuid <username>`
        - `easyauth.commands.auth.clearUuid`
        - **Default**: op-level 4
    * `getUuid <username>`
        - `easyauth.commands.auth.getUuid`
        - **Default**: op-level 3
