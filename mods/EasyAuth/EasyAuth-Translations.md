# Different language?
Since 1.9.3, most of the messages are translated server-side.  
But some messages cannot be automatically translated (at least for now). For example, a kick message before the player joins the server uses the `text` of the section or `default-language`.  
All translations can be configured in `config/EasyAuth/translation.conf`.  

- `enable-server-side-translation` (default `true`): on Fabric, EasyAuth sends each message in the language of the client. NeoForge has no server-side translation  
- `default-language` (default `en_us`): the language of the messages without server-side translation  
- Each message has a section with `text`, `enabled` and `serverSide`. A message with `enabled=false` is not sent. Without server-side translation or with `serverSide=false`, EasyAuth sends the `text` of the section. When `text` is empty, EasyAuth sends the message in `default-language`

You can find translations for all supported languages in [that folder](https://github.com/NikitaCartes/EasyAuth/tree/HEAD/src/main/resources/data/easyauth/lang)

Want to contribute? See below.

## Translation contributions
1. Fork the repository
2. Add a language file (make sure to follow the [Minecraft language codes](https://minecraft.wiki/w/Language)) as JSON.
    1. Name it, for example, `en_us.json` for American English
    2. Translate the messages
3. Put your name in `README.md` in `Contributors` list (optional)
4. Commit the file and submit a PR

Or create an Issue with your translation, and I will add it by myself.
