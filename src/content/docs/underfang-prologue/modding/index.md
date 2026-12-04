---
title: 'Modding'
description: 'Make and install mods for Underfang: Prologue.'
slug: underfang-prologue/modding
---

A mod can change anything in the game: texts, pictures, sounds, models, the player, the spider, the menus, the order of the story. It can also add new places, languages and keys. You don't need the game's project, and for most mods you don't need Godot either. A text editor is enough.

:::note
This guide is for version 2.0 of Underfang: Prologue.
:::

## Install a mod

1. Drop the `.udf` file on the game window. Or open **Settings > Mods > Open folder** and put it there.
2. Turn it on in **Settings > Mods**.
3. Press **Restart the game**.

Mods are off until you turn them on.

:::caution
A mod can run any code on your computer, like any other program you download. Only turn on mods from people you trust.
:::

## Your first mod

1. Open **Settings > Mods > Open folder**.
2. Make a new text file there and call it `my_first_mod.udf`.
3. Put this in it:

```json title="my_first_mod.udf"
{
	"name": "My first mod",
	"creator": "Your name",
	"version": "1.0",
	"description": "Faster legs, and a new word in the menu.",
	"player": {"walk_speed_multiplier": 1.5},
	"texts": {"en": {"Play": "Fall asleep"}}
}
```

4. In the game, press **Refresh**, turn the mod on and restart.

## How a mod is built

A small mod is one text file, like the one above. A bigger mod is a folder in the mods folder:

```text
my_mod/
	mod.json                   what the mod is, and simple changes
	mod_entry.gd               a script that runs when the game starts
	replace/assets/...         takes the place of a file of the game
	extend/game/...            changes a script of the game
	anything_else.png          your own files
```

Everything is optional. Your own files are found in the game at `res://mods/my_mod/`, for example `res://mods/my_mod/anything_else.png`. The folder's name is the mod's id. Use small letters and `_`.

The quickest start is to copy `example_mods/template`, next to the game, and change it. If you rename it, also change `"id"` in its `mod.json` and the path in its `waiting_room.tscn`.

## What do you want to do?

| | |
|---|---|
| Change texts, speeds or the story order, without a script | [mod.json](/underfang-prologue/modding/mod-json/) |
| Use your own pictures, sounds, models and fonts | [Replace files](/underfang-prologue/modding/replace-files/) |
| Change how the game works | [Scripts](/underfang-prologue/modding/scripts/) |
| Build a new place | [New places](/underfang-prologue/modding/new-places/) |
| Copy something that works | [Recipes](/underfang-prologue/modding/recipes/) |
| Find a mistake, or share your mod | [Test and share](/underfang-prologue/modding/test-and-share/) |
| Look up a name, a script or a file | [Reference](/underfang-prologue/modding/reference/names/) |
