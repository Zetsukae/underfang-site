---
title: 'Test and share your mod'
description: 'Find mistakes, and share your mod with others.'
slug: underfang-prologue/modding/test-and-share
---

## Test and fix your mod

- Mistakes are shown in red in **Settings > Mods**.
- Everything the game says is in `%APPDATA%\Godot\app_userdata\Underfang Prologue Remake\logs\godot.log`. Your `print()` lines are there too.
- To jump to your place, press 7 twice in the main menu. Then, while playing, open the debug menu with the key to the left of 1 and type `goto my_room`.
- To start the game with every mod of a folder turned on, without touching your save:

```powershell
.\UnderfangPrologueRemake.exe -- --sandbox mods=C:\my_mods
```

- If the game doesn't start because of a mod, start it again. It leaves the mods out that time, so you can turn the bad one off.
- To start without mods at any time:

```powershell
.\UnderfangPrologueRemake.exe -- --no-mods
```

## Share your mod

1. Add an `"id"` to `mod.json`, the same as your folder's name.
2. Zip the folder.
3. Rename `my_mod.zip` to `my_mod.udf`.

If you want, put a `my_mod.udf.sha256` file next to it with the file's SHA-256 in it. The game then refuses the mod if somebody changed it.

Don't share the game's own files. A mod only needs what it changes.

## Mods made in Godot

You can also build your mod as a Godot project, with the editor for scenes, animations and baked light. Use the Godot version the game is made with: 4.7.

1. Put everything in `mods/my_mod/`, with a `mod_entry.gd` in it.
2. Use **Project > Export > Export PCK/ZIP**, and save it as `my_mod.pck` or `my_mod.zip`.
3. Rename it to `my_mod.udf`. The name of a pck has to match the folder.

To replace a file of the game, give it the same path in your project. Godot will complain that it doesn't know `Level`, `Player` and the others: in your project they don't exist. It exports them anyway, and they work in the game.

A zip can have a `mod.json`, at `mods/my_mod/mod.json`. `extend/` doesn't work in mods made this way.

## Good to know

- Mods load in alphabetical order. When two replace the same file, the last one wins.
- Turning a mod on or off always needs a restart.
- If a mod with new memories is turned off, they leave the player's journal.
- Mods and settings are kept apart from the save. Nothing in the story touches them.
- The mods folder is `%APPDATA%\Godot\app_userdata\Underfang Prologue Remake\mods`.
- Opening a `.udf` with the game also installs it.
- Mods for the older Underfang Prologue still load if they are text mods, unless they ask for another `game_version`. Mods that change its files need an update, because the files have moved.
