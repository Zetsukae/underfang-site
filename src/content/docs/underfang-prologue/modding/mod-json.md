---
title: 'mod.json'
description: 'Every field of mod.json, with examples.'
slug: underfang-prologue/modding/mod-json
---

`mod.json` says what your mod is. It can also change a lot by itself, without a script.

| Field | What it does |
|---|---|
| `name`, `creator`, `version`, `description` | Shown in the Mods menu. |
| `id` | The mod's id, if it should not be the file's name. Set it when you share a `.udf`, so renaming the file breaks nothing. |
| `game_version` | Only start with this version of the game, for example `"2.0"`. |
| `player` | How the body moves. |
| `death_progression` | Other `player` values after a number of deaths. |
| `startup_message` | A paper shown in the main menu. 500 characters at most. |
| `startup_toast` | A small message in the corner of the main menu. |
| `texts` | Change or translate any text. |
| `languages` | Add languages to the settings. |
| `memories`, `notes`, `thoughts` | Add or change them. |
| `scenes`, `next`, `checkpoints` | New places, and when the story goes there. |
| `loops` | Which part of a music file repeats. |

You can add fields of your own and read them with `ModLoader.get_active_mod_data()`.

## player

1.0 is normal. Each multiplier can go from 0.1 to 3. `low_stamina_threshold` goes from 0 to 100: below it, the player slows down.

```json
{
	"player": {
		"walk_speed_multiplier": 1.1,
		"sprint_speed_multiplier": 1.2,
		"max_stamina_multiplier": 1.5,
		"stamina_drain_multiplier": 0.8,
		"stamina_regen_multiplier": 1.0,
		"low_stamina_threshold": 30,
		"low_stamina_speed_multiplier": 0.7
	},
	"death_progression": [
		{"min_deaths": 3, "player": {"stamina_drain_multiplier": 1.4}}
	]
}
```

## texts and languages

The English text is the key, exactly as the game shows it. To translate the game, add the language and give each text a translation. What you leave out stays in English.

```json
{
	"languages": {"es": "Español"},
	"texts": {
		"es": {"Play": "Jugar", "Settings": "Ajustes"},
		"en": {"Quit": "Wake up for real"}
	}
}
```

## memories, notes and thoughts

Use a new name to add one, or a name from the [reference](/underfang-prologue/modding/reference/names/) to change one. In a note, `true` means it was typed by a machine. In a thought, the first answer of each line is the honest one. `shape` is `eye`, `legs`, `crowd`, `door`, `hall` or `kid`.

```json
{
	"memories": {"my_swing": ["The swing", "It still moves when nobody is there."]},
	"notes": {"my_note": ["On the wall", "Don't look up.", false]},
	"thoughts": {
		"my_thought": {
			"name": "The One Upstairs", "shape": "eye", "grip": 4, "beats": 3, "speed": 1.0,
			"intro": "Someone is walking above you. There is no upstairs.",
			"lines": [
				["Do you hear me?", ["Yes.", "No.", "Go away."]],
				["Should I come down?", ["I'd rather you didn't.", "Please do.", "..."]]
			],
			"win": "The steps stop. A door closes, politely."
		}
	}
}
```

These only exist in the game once a place uses them: see the [recipes](/underfang-prologue/modding/recipes/).

## scenes and next

`scenes` gives your place a name. `next` says what comes after which scene. To react to one outcome only, write `"scene:outcome"`, for example `"level:found"`. Scenes in `checkpoints` are where Continue goes back to.

```json
{
	"scenes": {"my_room": "my_room.tscn"},
	"next": {"story": "my_room", "my_room": "game_intro"},
	"checkpoints": ["my_room"]
}
```
