---
title: 'Change how the game works'
description: 'Change the game with GDScript.'
slug: underfang-prologue/modding/scripts
---

Scripts are written in GDScript, the language of Godot. They are plain text files that end with `.gd`. The [Godot documentation](https://docs.godotengine.org) explains the language.

## mod_entry.gd

Runs once when the game starts, and stays alive. It has to start with `extends Node`.

Names in CAPITALS in the [list of scripts](/underfang-prologue/modding/reference/scripts/) are values you can simply change:

```gdscript wrap
extends Node

func _ready() -> void:
	Player.RUN = 9.0
	State.MEMORIES_PER_POINT = 2
	Memories.ALL["kite"][1] = "It came down by itself."
	Flow.scene_changed.connect(_entered)

func _entered(id: String) -> void:
	print("Now in: ", id)
```

| Tells you when | |
|---|---|
| `Flow.scene_changed(id)` | The game entered another scene. |
| `State.memory_gained(id)` | The player found a memory. |
| `Settings.changed` | A setting changed. |
| `ModLoader.game_started` | Everything is loaded. |
| `ModLoader.active_scene_changed(scene_root)` | Any scene changed, with the scene itself. |

To remember something in the player's save, use `State.flags["my_mod_key"] = 3`, then `State.save_game()`.

## extend/

This changes one of the game's scripts and leaves the rest of it as it is. Put your file in `extend/`, with the path of the script you want to change. Write only the functions you change. `super()` runs the original one.

```gdscript wrap title="extend/game/actors/spider.gd"
extends Spider

func _start_chase() -> void:
	super()
	UI.whisper("It heard you.")
```

- Start with `extends` and the script's name in **bold** in the list of scripts. If it has none, use its path: `extends "res://game/levels/cave.gd"`.
- Don't write `class_name`.
- Several mods can change the same script. Start the names of your own variables with your mod's id, so they don't clash.
- It works for every script in the list, the menus and the story order included.
- To throw a script away completely, put a new one in `replace/` instead. It then needs everything the old one had.
