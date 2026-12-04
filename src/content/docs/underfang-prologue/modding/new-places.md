---
title: 'Make a new place'
description: 'Build your own level for Underfang: Prologue.'
slug: underfang-prologue/modding/new-places
---

A place is a scene file and a script. The scene can be this short. Give `mood` a name from the [reference](/underfang-prologue/modding/reference/names/), and replace `my_mod` with your mod's id:

```text title="my_room.tscn"
[gd_scene format=3]

[ext_resource type="Script" path="res://mods/my_mod/my_room.gd" id="1"]
[ext_resource type="PackedScene" path="res://game/actors/player.tscn" id="2"]

[node name="MyRoom" type="Node3D"]
script = ExtResource("1")
mood = "hall"

[node name="Player" parent="." instance=ExtResource("2")]
```

```gdscript wrap title="my_room.gd"
extends Level

func start() -> void:
	box(Vector3(0, -0.1, 0), Vector3(12, 0.2, 12), Color(0.1, 0.1, 0.1))   # where, how big, colour
	light(Vector3(0, 3, 0), Color(1.0, 0.8, 0.6), 2.0, 10.0)
	await get_tree().physics_frame   # lets the floor exist before things are put on it
	player.teleport(Vector3(0, 0.1, 4))
	memory("my_swing", Vector3(-2, 0.2, 0))
	paper("my_note", Vector3(2, 0.2, 0))
	stand("retro_pc", Vector3(0, 0, -4))
	Interactable.add(self, Vector3(0, 0.6, -4), "Look", _look, true)

func _look() -> void:
	await UI.say([["You", "Who left this on?"], ["PC", "You did."]])
	if await think("my_thought"): complete()
```

`complete()` goes to the next scene. Everything a place can do is in the [list of scripts](/underfang-prologue/modding/reference/scripts/#gamelevelslevel_basegd--level), under `level_base.gd`. The most useful:

| | |
|---|---|
| `box`, `solid`, `prop`, `stand`, `light`, `sign_3d` | Build the place. |
| `memory`, `paper`, `Interactable.add` | Things to find and use. |
| `when_near` | Something happens when the player comes close. |
| `think` | A fight with a thought. True if the player won. |
| `UI.say`, `UI.note`, `UI.keypad`, `UI.objective`, `UI.whisper` | Talk to the player. |
| `Sound.music`, `Sound.play` | A name from the reference, or your own file: `Sound.play("res://mods/my_mod/boo.mp3")`. |
| `complete` | Go on with the story. |

For a place you only watch, use `extends Cutscene`, write `play()` instead of `start()`, and leave the Player out of the scene file.

Built a place in Blender? Export it as glb and show it with `add_child(load("res://mods/my_mod/house.glb").instantiate())`. Objects whose name ends with `-col` get solid when you open the glb in Godot, but not when the game loads it directly, so add the walls with `solid`.
