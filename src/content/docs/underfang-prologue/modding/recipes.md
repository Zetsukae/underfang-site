---
title: 'Recipes'
description: 'Small mods to copy.'
slug: underfang-prologue/modding/recipes
---

Each one is a complete file. Its title says where it goes.

## Put something in a place of the game

`spot(0)` to `spot(29)` are places spread over the map.

```gdscript wrap title="extend/game/levels/cave.gd"
extends "res://game/levels/cave.gd"

func start() -> void:
	super()
	memory("my_swing", spot(5))
	paper("my_note", spot(12))
```

## A spider that always hears you

```gdscript wrap title="extend/game/actors/player.gd"
extends Player

func noise() -> float:
	return 40.0   # metres
```

## A new key, a new setting and another cursor

```gdscript wrap title="mod_entry.gd"
extends Node

func _ready() -> void:
	Controls.add("my_mod_shout", "Shout", "k%d" % KEY_G)
	Settings.add("my_mod_loud", true)
	SettingsPanel.BLOCKS[1].append(["My mod", [["Shout loudly", "my_mod_loud"]]])
	Input.set_custom_mouse_cursor(load("res://assets/textures/fang.png"))

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("my_mod_shout") and UI.gameplay:
		UI.whisper("HELLO?" if Settings.value("my_mod_loud") else "hello?")
```

## A conversation with choices

This one is a part of a script, not a whole file.

```gdscript wrap
var picked: Array = await UI.say([
	["Gale", "Are you coming?"],
	{"choice": ["Yes.", "Not yet."], "replies": [[["Gale", "Good."]], [["Gale", "I'll wait."]]]},
])
if picked[0] == 0: complete()
```
