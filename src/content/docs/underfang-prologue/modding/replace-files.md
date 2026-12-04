---
title: 'Replace pictures, sounds and models'
description: 'Use your own files in Underfang: Prologue.'
slug: underfang-prologue/modding/replace-files
---

Put your file in `replace/`, with the same folders and the same name as in the game. This gives the menus another pointer, and the cave other music:

```text
my_mod/replace/assets/textures/fang.png
my_mod/replace/assets/audio/music/cave.mp3
```

The [list of files](/underfang-prologue/modding/reference/files/) has every file, with the size of each picture.

| Kind | Formats |
|---|---|
| Pictures | png, jpg, webp |
| Sounds and music | mp3, ogg, wav |
| Models | glb |
| Fonts | ttf, otf |
| Shaders | gdshader |

Keep the game's file name, even if your file has another format. An ogg called `cave.mp3` works.

New music repeats from start to end. To repeat only a part, give its start, its end and the overlap in seconds: `"loops": {"cave": [2.0, 61.5, 1.0]}`.

A new model keeps the old one's place and size in the world. If that list names animations for the old model, yours needs animations with the same names.
