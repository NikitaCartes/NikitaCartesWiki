# NikitaCartes Wiki

This repository is the source of the wiki site of the NikitaCartes mods. The site shows the wiki of each mod and the versions of each wiki.

## Structure

- `Home.md`: the start page of the site
- `Home.<lang>.md`: the translation of `Home.md`, for example `Home.ru.md`
- `mods/<Mod>/`: one submodule for each mod. Each submodule is the native GitHub wiki of the mod repository (`<Repository>.wiki.git`)
- `.vitepress/wiki.mjs`: the script that copies the wikis and their translations to `generated/` before VitePress builds the site
- `.vitepress/languages.mjs`: the languages, their messages and the interface translations
- `.vitepress/theme/`: the theme and the language switch
- `.github/workflows/pages.yml`: the workflow that builds the site and deploys the site to GitHub Pages.

## Cloning

```
git clone --recurse-submodules https://github.com/NikitaCartes/NikitaCartesWiki.git
```

## Editing a wiki

1. Edit the pages in `mods/<Mod>/`.
2. Commit and push in `mods/<Mod>/`. The native wiki of the mod shows the change.
3. Optional: commit the new submodule commit in this repository.

The site uses the latest commits of the wikis on GitHub. The site builds after each push to this repository, each day at 03:00 UTC, and after a manual start of the workflow.

A link `[Text](Page)` goes to the page `Page.md` of the same wiki, as in the native wiki. In `Home.md`, `[Text](EasyAuth)` goes to the Home page of the EasyAuth wiki, and `[Text](EasyAuth/Config)` goes to the Config page of that wiki.

When a link goes to a page that does not exist, the build fails. The site then keeps the previous version.

The block `<!-- site-link -->...<!-- /site-link -->` in the `Home.md` of a wiki adds the link to the site on the native GitHub wiki. The site removes this block.

## Versions

The `master` branch is the current version. The native wiki shows only `master`. Each branch with a name that starts with a digit, for example `3.x`, is one more version on the site, at `/<Mod>/3.x/`. The site does not show other branches.

When EasyAuth 4.0 releases, keep the documentation of 3.x in the branch `3.x`:

```
git -C mods/EasyAuth branch 3.x master
git -C mods/EasyAuth switch master
git -C mods/EasyAuth merge 4.x
git -C mods/EasyAuth push origin master 3.x
git -C mods/EasyAuth push origin --delete 4.x
```

## Languages

English is at `/`. A translation is at `/<lang>/`, for example `/ru/`. The language switch in the header goes to the same page in the other language.

The translation of a wiki is in the branch `lang/<lang>/<version>` of its repository. `<version>` is `latest` for `master` or the name of a version branch, for example `2.x`. So Russian has the branch `lang/ru/latest` in each wiki and the branch `lang/ru/2.x` in EasyAuth. The branch has the pages of its source branch with the same file names. The workflow fetches all branches of each wiki.

A translated page starts with the Git blob hash of its English page:

```
---
source: <hash>
---
```

`git hash-object <file>` prints the hash. When the hash differs from the English page, or the translated page does not exist, the site shows the English text with a warning in Russian. A page of a version branch also has the warning of the version.

The translation of the site `Home.md` is `Home.<lang>.md` in the root of this repository, for example `Home.ru.md`. It has the same `source` frontmatter.

To add a language, add it to `.vitepress/languages.mjs`, create the branches in the wikis and create `Home.<lang>.md`. A branch `lang/<lang>/...` without an entry in `languages.mjs` gets the upper-case code as the label and the English messages.

## Adding a wiki

1. On GitHub, open the Wiki tab of the mod repository and create the first page. GitHub creates the wiki repository only then.
2. Add the wiki as a submodule:

   ```
   git submodule add https://github.com/NikitaCartes/<Repository>.wiki.git mods/<Mod>
   ```

The wiki must have a `Home.md` page. The first `# Heading` of `Home.md` is the name of the mod in the sidebar. A `_Sidebar.md` page sets the sidebar of the wiki. Without `_Sidebar.md`, the sidebar shows all pages in alphabetical order.

## Building

Install Node.js 20 or later. Then:

```
npm ci
npm run dev
```

`npm run dev` starts a local server with the site. `npm run build` writes the static site to `.vitepress/dist`. `npm test` runs the tests of `wiki.mjs`.

The script reads the checked-out branch of each wiki from the working tree, so the local site shows changes that are not committed. To read the wikis again, restart `npm run dev`.

## Hosting the site

`npm run build` makes a site for the root of a server. For a subfolder, set the `BASE` variable, for example `BASE=/NikitaCartesWiki/`. The GitHub Pages workflow does this.

The URLs of the pages have no `.html`. Configure the server to try `<path>.html`. For nginx:

```
location / {
    try_files $uri $uri.html $uri/ =404;
}
```
