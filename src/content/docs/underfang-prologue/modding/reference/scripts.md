---
title: 'Scripts'
description: 'Every script of Underfang: Prologue that a mod can change.'
slug: underfang-prologue/modding/reference/scripts
---

:::caution[Spoilers]
These names give away parts of the story. Finish the game first.
:::

To change one, put your version in `extend/` followed by the path shown here. A name in **bold** can be used anywhere in your own scripts.
Functions that start with `_` can be changed too.

## The game itself

### `game/core/controls.gd`  **Controls**

Every action the player can rebind, for keyboard, mouse and controller.
Bindings are saved as short texts: k87 = key, m1 = mouse button, b0 = pad button, a5+ = pad axis.

```gdscript wrap
# values
static var ACTIONS
static var XBOX
static var SONY
static var NINTENDO
static var DPAD := {11: "D-pad up", 12: "D-pad down", 13: "D-pad left", 14: "D-pad right"}
static var AXES
```

```gdscript wrap
# functions
static is_pad(code: String) -> bool
static encode(e: InputEvent) -> String   # Text for a pressed key, button or stick. "" when it cannot be used.
static decode(code: String) -> InputEvent
static codes(action: String, pad: bool) -> Array
static _set_codes(action: String, pad: bool, list: Array) -> void
static bind(action: String, code: String) -> void   # Gives an action a new key. If another action had it, that one gets the old key.
static add(action: String, label: String, code: String) -> void   # A key of a mod's own, which players can change like the others. Controls.add("dance", "Dance", "k%d" % KEY_G)
static restore(saved: Dictionary) -> void
static reset() -> void
static name_of(action: String, pad: bool) -> String
static text(code: String) -> String
static _text(code: String) -> String
static _names() -> Dictionary
```

### `game/core/discord.gd`  **Discord**

Autoload "Discord": shows the game on the player's Discord profile for as long as it runs.

```gdscript wrap
# values
static var APP := "1536023242077376585"
static var STATE := "Dreaming. . ."
static var PIPE := "\\\\?\\pipe\\discord-ipc-%d"   # Discord listens here on Windows.
var _pipe: FileAccess
```

```gdscript wrap
# functions
_ready() -> void
_connect() -> bool
_send(kind: int, what: Dictionary) -> void   # In one piece: some Discord apps hang up when a message arrives in parts.
```

### `game/core/flow.gd`  **Flow**

Autoload "Flow": the storyboard. Every scene calls Flow.finish() when it is done;
next_scene() below is the single place that decides where the story goes.

```gdscript wrap
# signals
scene_changed(id: String)
```

```gdscript wrap
# values
var SCENES
var MODELS   # What a scene puts in the world by itself. Loaded in the background, while the spider walks.
var CHECKPOINTS: Array[String]   # Scenes the game can be resumed from.
var current := ""
var busy := false
var curtain := false   # True from the moment a place fades out until the next one fades in.
var leaving := false   # True while a place fades out. Nothing in it may start to talk any more.
var _fade: ColorRect
var _spider := TextureRect.new()
var _walk := AtlasTexture.new()
var _steps := 0.0
var _loading := false
var _melt := 0.0
var _quiet := false
var _fading: Tween
var _kept: Array[Resource] = []
```

```gdscript wrap
# functions
_ready() -> void
_process(delta: float) -> void
static next_scene(id: String, outcome: String, s: Dictionary) -> String   # The storyboard as a pure function, so tests can walk the whole story without playing it.
finish(outcome := "") -> void   # Called by every scene when it is over.
go(id: String, fade_time := 0.6) -> void
melt(color: Color, time := 3.0) -> void   # The story has already faded to this colour. The next scene comes slowly out of it, with nothing in between.
retry() -> void   # Restarts the current scene (used when a puzzle or chase resets).
fade_to(alpha: float, time := 0.6) -> void
adopt(scene: Node) -> void   # When a scene is started directly from the editor, work out which one it is.
```

### `game/core/settings.gd`  **Settings**

```gdscript wrap
# signals
changed
```

```gdscript wrap
# values
const PATH := "user://settings.cfg"
var DEFAULTS
var LANGUAGES := {"en": "English", "fr": "Français"}
var values := DEFAULTS.duplicate()
```

```gdscript wrap
# functions
_ready() -> void
add(key: String, default: Variant) -> void   # A setting of a mod's own, kept with the others. Add a row to SettingsPanel.BLOCKS to show it.
value(key: String) -> Variant
put(key: String, v: Variant) -> void
apply() -> void
```

### `game/core/sound.gd`  **Sound**

Autoload "Sound": crossfading music and effects. Everything comes from the original game's recordings.

```gdscript wrap
# values
static var MUSIC := "res://assets/audio/music/%s.mp3"
static var SFX := "res://assets/audio/sfx/%s.mp3"
var CUES   # Short pieces of longer recordings: [file, start, length, volume, pitch].
var STEPS   # One recorded footstep, heard on different floors: [cue, volume, pitch, bus, seconds later].
var NOTES := [1.0, 1.122, 1.26, 1.498, 1.682, 1.498, 1.26, 1.122]   # The notes the rainbow plays under your feet.
var LOOPS   # The part of each recording that can repeat: [start, end, overlap] in seconds. Everything outside it is silence or a fade-out, which used to be heard as a gap.
var _now: AudioStreamPlayer
var _track := ""
var _gain := 1.0
var _held := {}
var _menu := Node.new()   # Menu sounds live here, so pausing the game does not cut them off.
var _last_menu := 0
var _blip: AudioStreamPlayer
var _drone := AudioStreamPlayer.new()
var _drone_level := 0.0
var _tension := 0.0
var _beat := 0.0
var _foot := 0
```

```gdscript wrap
# functions
_ready() -> void
_bus(id: String, effect: AudioEffect) -> void
hold(menu: Node) -> void   # Pauses every sound for as long as this menu is open. Menus can be opened on top of each other.
_pause(on: bool) -> void
music(track: String, volume_db := 0.0, fade := 1.5) -> void   # Changes the music. Asking for what is already playing only moves its volume.
_enter(fade: float, pitch := 1.0) -> void
_leave(fade: float) -> void
music_pitch(pitch: float, time := 1.0) -> void
play(sfx: String, volume_db := 0.0, pitch := 1.0) -> AudioStreamPlayer
menu(sfx: String) -> void   # "hover" or "press". Moving onto a button right after pressing one stays quiet.
step(floor_kind: String, volume_db := 0.0) -> void
play_at(sfx: String, where: Node3D, volume_db := 0.0, pitch := 1.0, max_distance := 40.0) -> AudioStreamPlayer3D
_file(id: String) -> String   # A recording by its short name, or any file by its full path.
_start(p: Node, sfx: String, volume_db: float, pitch: float) -> void
drone(amount: float) -> void   # A low hum that grows as you get warmer. 0 = silent.
set_tension(amount: float) -> void   # 0 = calm, 1 = about to be caught. Drives the heartbeat.
_process(delta: float) -> void
stop_all() -> void
```

### `game/core/state.gd`  **State**

Autoload "State": everything the game remembers about the player.

```gdscript wrap
# signals
memory_gained(id: String)
changed
```

```gdscript wrap
# values
const RUN1 := "run1"   # Play
const RUN2 := "run2"
const DEAD := "dead"
const RUN3 := "run3"
static var TRAITS: Array[String] = ["nerve", "breath", "lucidity"]
static var TRAIT_MAX := 5
static var MEMORIES_PER_POINT := 3
var phase := RUN1
var deaths := 0
var total_deaths := 0
var checkpoint := ""   # Scene id that "Keep dreaming" returns to.
var last_act := false   # Run 3: the second data recovery has happened.
var playtime := 0.0
var memories: Array = []
var notes: Array = []
var traits := {"nerve": 0, "breath": 0, "lucidity": 0}
var spent_points := 0
var flags := {}
```

```gdscript wrap
# functions
_ready() -> void
_process(delta: float) -> void
reset() -> void
run() -> int
has_save() -> bool
add_death() -> void
set_checkpoint(scene_id: String) -> void
finish_run1() -> void
finish_run2() -> void
begin_true_run() -> void
unlock_last_act() -> void
wipe_everything() -> Dictionary
stars() -> int   # One for every time the game was finished.
remember(id: String) -> bool
add_note(id: String) -> void
free_points() -> int
spend_point(trait_name: String) -> bool
save_game() -> void
load_game() -> void
```

## Places you play in

### `game/levels/cave.gd`

"level": the cave. Runs 1 and 3.
Run 1 repeats three times; each loop has new lanterns, new memories and a braver spider.
You can be caught early, or light every lantern and be caught anyway. Both count.

```gdscript wrap
# values
static var LOOPS
static var PAGES := ["web", "fang", "antidote", "bookmark"]
var spider: Spider
var loop := 0
var lit := 0
var total := 0
var home := Vector3.ZERO
var bitten := false
var _dying := false
```

```gdscript wrap
# functions
start() -> void
_caught() -> void   # The first time it catches you, it lets go. The second time it doesn't.
_let_go() -> void
_die() -> void
_lantern_run() -> void
_objective() -> void
_lantern(at: Vector3, memory_id: String) -> void
_round(on: Node3D, at: Vector3, size: Vector3, mat: Material, shape: PrimitiveMesh) -> void
_on_lit(at: Vector3) -> void
_lights_out() -> void
_glimpse() -> void   # A child runs around a corner ahead of you.
_open_door() -> void
_behind_the_door() -> void
_true_run() -> void
_page_found() -> void
_gale() -> void
```

### `game/levels/classroom.gd`

"just_be_confident" (run 2): find your seat.

```gdscript wrap
# values
static var COLS := [-2.72, -0.86, 1.13, 2.84]
static var ROWS := [2.16, 0.77, -0.63, -2.03, -3.42]   # desks, front to back
static var PULL
static var BACK
static var SEAT := Vector3(2.84, 0.0, -0.63 - BACK)     # third row, by the window
var answered := false
var read_board := false
var wrong_seats := 0
var _kids := {}   # Seat -> [material, how far the head has turned]
```

```gdscript wrap
# functions
_enter_tree() -> void
start() -> void
_classmate(at: Vector3) -> void   # One of the faceless people, sitting down.
_process(delta: float) -> void   # They only turn their heads while you are not looking at the board.
_school_run() -> void
_objective() -> void
_register() -> void
_board() -> void
_sit(at: Vector3) -> void
```

### `game/levels/cutscene.gd`  **Cutscene**

Base for non-playable scenes: a camera, a few helpers, and "press pause twice to skip".
Override play(). When it returns, the story continues.

```gdscript wrap
# values
@export var skippable := true
@export var mood := "void"
var cam := Camera3D.new()
var env: Environment
var _skip := Kit.label("Press again to skip", 17, Kit.DIM)
var _armed := 0.0
var alive := 1.0   # How much the camera breathes. Nobody holds their head perfectly still.
var _sway := Basis()
var _clock := randf() * 100.0
var _layer := CanvasLayer.new()
var _move: Tween
```

```gdscript wrap
# functions
_ready() -> void
play() -> void
end(outcome := "") -> void
_process(delta: float) -> void
_input(event: InputEvent) -> void
wait(seconds: float) -> void
shot(from: Vector3, look: Vector3) -> void
glide(from: Vector3, look_a: Vector3, to: Vector3, look_b: Vector3, time: float, ease_type := Tween.EASE_IN_OUT) -> void   # Moves the camera. Call without await to talk over it.
drift(to: Vector3, look: Vector3, time: float, ease_type := Tween.EASE_IN_OUT) -> void   # The same, from wherever the camera is now.
act(keys: Array, pace := 1.0) -> void   # Plays a performance: [[seconds, rotation in degrees, position or nothing], ...], smooth through every point.
stroll(to: Vector3, look_a: Vector3, look_b: Vector3, pace := 1.35, eye := 1.62) -> void   # Walks there on foot: heavy steps, uneven ground, eyes on whatever it is.
_ground(p: Vector3, otherwise: float) -> float
solid(model: Node3D, below := INF) -> void   # Lets stroll() feel the ground of a model that has no collision of its own.
prop(model: String, at := Vector3.ZERO, size := 1.0, rot := Vector3.ZERO) -> Node3D
lamp(at: Vector3, color: Color, energy := 2.0, reach := 12.0) -> OmniLight3D
caption(text: String, size := 38, color := Kit.BONE, font: Font = null, up := 0.0) -> Label
line(text: String, hold := 2.5, size := 38, color := Kit.BONE, font: Font = null, up := 0.0) -> void   # Centre-screen text that fades in, holds and fades out.
black(alpha: float, time := 1.0, color := Color.BLACK) -> void
eyes(open: float, time := 1.0) -> void   # Eyelids: 0 = closed, 1 = open.
actor(model: String, anim: String, at: Vector3, yaw := 0.0, size := 0.75) -> Node3D
```

### `game/levels/eyes.gd`

"DREAMS/dreams" (run 2): the checkered walkway. Move only while the eyes are shut.
The wall at the far end says NO ESCAPE. The way out is to fall.

```gdscript wrap
# values
static var FROM := -57.0
static var DOOR_X := 69.0
static var MID := -13.7
static var FLOOR := 0.36
static var PULLED := ["Don't leave us.", "Dreaming is that bad?", "We saw you.", "WHY."]
var eyes: Array[ShaderMaterial] = []
var open := 0.0
var watching := false
var read_door := false
var seen := 0.0
var _clock := 4.0
var _stage := 0   # 0 shut, 1 about to open, 2 open
```

```gdscript wrap
# functions
start() -> void
_eye() -> void
_process(delta: float) -> void
_cycle(delta: float) -> void
_pull_back() -> void
_door() -> void
_fall() -> void
bot_step(bot: Node, delta: float) -> bool
```

### `game/levels/hall.gd`

"infinity" (run 2): the same hallway, over and over.
The keypad works at any time, if you already know it.

```gdscript wrap
# values
static var START := Vector3(0.0, 0.1, 1.2)
static var END_Z := -9.45
static var BACK_Z := 1.95
static var MID := 0.0
var streak := 0
var loops := 0
var wrong := ""   # What is different this time. Empty = nothing.
var bag: Array = []
var _moving := false
var _thing := Node3D.new()   # Everything that belongs to the current difference.
var _model: Node3D
var _lamps: Array[OmniLight3D] = []
var _tubes: Array[StandardMaterial3D] = []
var _seats: Array[StaticBody3D] = []
var _posters: Array[Node3D] = []
var _clocks: Array[Label3D] = []
```

```gdscript wrap
# functions
start() -> void
_settle() -> void   # The walls hang on bones, so they are drawn away from where their data says. Put them where you see them.
_own_light(m: MeshInstance3D) -> void   # The tubes and light boxes go out with the lamps.
_power(on: float) -> void
_wall(from: Vector3, side: float) -> Dictionary   # Where a wall really is.
_pin_up(at: Vector3) -> Node3D
_poster_says(head: String, small: String) -> void
_hang_clock(at: Vector3) -> Label3D   # A station clock hanging from two rods.
_lock(from: Vector3) -> void
_new_loop() -> void
_flip(side: float) -> void
_change(what: String) -> void
_physics_process(_delta: float) -> void
_answer(went_on: bool) -> void   # You walk through the door. The light goes, and when it comes back it is the hallway again.
_clue() -> void
_pin() -> void
bot_step(bot: Node, delta: float) -> bool
```

### `game/levels/humans.gd`

"humans": the city with nobody in it.
Run 1: rebuild the PC from three drives. The people only move when you look away.
Run 3: the same people stand still and show you the way.

```gdscript wrap
# values
static var PC_AT := Vector3(-23.3, 0.0, 8.4)
static var WHISPERS
static var DRIVES := {"drive_a": 20, "drive_b": 4, "drive_c": 17}
static var SPARE := [12, 23, 8, 26]
static var TRUTHS := [["true_name", 9], ["hum", 10], ["visitor", 24], ["promise", 22]]
var people: Array[Figure] = []
var carried: Array[String] = []
var beams: Array[Node3D] = []
var asked := false
var met := false
var found := 0
var lost := 0
var _busy := false
var _talk := 0.0
var _told := 0
var _spoke: Array[Figure] = []
```

```gdscript wrap
# functions
_enter_tree() -> void
start() -> void
_place_pc() -> void
_use_pc() -> void
_answer(f: Figure) -> Array   # What one of the people says. Whoever you ask first has the first thing to say.
_first_run() -> void
_errands() -> void   # Until you touch the PC they are just people with somewhere to be.
_drive(id: String, at: Vector3) -> void
_count() -> void
_touched() -> void
_process(delta: float) -> void
_true_run() -> void
_next() -> void
_show_way(to: Vector3) -> void   # The people line the street, all facing the way you should go.
_lead(f: Figure, to: Vector3) -> void
```

### `game/levels/lab.gd`

"scenes/dreams": a laboratory. Restore the power, and hold still when the voice measures you.
In run 1 nobody should know whose voice it is.

```gdscript wrap
# values
static var BREAKERS := [10, 7, 3]
static var LOGS := {"log_01": 23, "log_04": 22, "log_09": 17, "log_12": 20, "log_15": 29}
static var KEEPSAKES := {"badge": 18, "mug": 24, "drawing": 9, "bed": 12, "birthday": 26}
var reset := 0
var measuring := false
var _slow := 0.0
var _arrows := Node3D.new()
var _red: OmniLight3D
var _exit: Interactable
```

```gdscript wrap
# functions
start() -> void
_objective() -> void
_breaker(at: Vector3) -> void
_on_reset() -> void
_near_breaker(at: Vector3) -> bool
_guide(to: Vector3) -> void   # Arrows on the floor along the shortest route, the way a person leaves them: where it turns, and now and then in between.
_someone() -> void   # A tall shape at the end of the corridor. It is gone when you get there.
_measure() -> void
_physics_process(delta: float) -> void
_leave() -> void
bot_step(_bot: Node, _delta: float) -> bool
```

### `game/levels/level_base.gd`  **Level**

Base for playable scenes. Expects children "Player" and (optionally) "Map" with "Spots".

```gdscript wrap
# values
@export var mood := "cave"
var floor_kind := "stone"   # What footsteps sound like here. One of Sound.STEPS.
var player: Player
var env: Environment
var done := false
```

```gdscript wrap
# functions
_ready() -> void
start() -> void   # Override: set the scene up.
complete(outcome := "") -> void
wait(seconds: float) -> void
spot(i: int) -> Vector3
spots() -> Array[Vector3]
floor_at(p: Vector3) -> Dictionary
_floor(p: Vector3) -> Vector3
bumps(at: Vector3, width: float) -> float   # How bumpy the floor is under something this wide. A slope counts as smooth, a step does not.
rest(at: Vector3, width := 0.4) -> Transform3D   # The smoothest bit of floor around a point, tilted the way the floor is.
stand(model: String, at: Vector3, size := 1.0, yaw := 0.0, width := 0.6) -> Node3D   # Stands a model up so that its lowest point touches the floor.
lower(p: Node3D, to: Vector3) -> Node3D   # Moves a model so that its lowest point is exactly there.
stain(at: Vector3, size := 1.0, parent: Node = self) -> MeshInstance3D   # A stain that follows every bump of the floor.
light(at: Vector3, color: Color, energy := 1.5, reach := 7.0, parent: Node = self) -> OmniLight3D
prop(model: String, at: Vector3, size := 1.0, rot := Vector3.ZERO, parent: Node = self) -> Node3D
box(at: Vector3, size: Vector3, color := Color.BLACK, solid := true, glow := 0.0) -> MeshInstance3D
face_open() -> void   # Turns the player towards the most open direction. Call after placing them.
solid(at: Vector3, size: Vector3) -> StaticBody3D   # An invisible wall or floor.
beam(parent: Node3D, color: Color) -> MeshInstance3D   # A tall thread of light, so a goal can be seen over the rooftops.
think(id: String) -> bool   # An encounter that puts this place's look back afterwards.
blackout(alpha: float, time := 0.5) -> void
sign_3d(text: String, at: Vector3, yaw := 0.0, size := 0.004, color := Kit.BONE, font: Font = null) -> Label3D
memory(id: String, at: Vector3, on_taken := Callable()) -> Interactable   # A firefly that holds a memory.
_mote(parent: Node3D, color: Color) -> void
paper(id: String, at: Vector3, on_read := Callable()) -> Interactable
sheet(text: String, machine := false) -> Node3D   # A sheet of paper with curled corners and the note's first lines on it.
when_near(at: Vector3, radius: float, what: Callable) -> void   # Runs a callback the first time the player comes within a distance of a point.
```

### `game/levels/mood.gd`  **Mood**

Lighting presets. Mood.apply(self, "cave") sets the environment, camera look and music.

```gdscript wrap
# values
static var PRESETS
```

```gdscript wrap
# functions
static backdrop(wanted: Color) -> Color   # With fog on, Forward+ turns a flat background colour linear twice, which makes it far too dark. This undoes one of the two.
static apply(host: Node3D, id: String) -> Environment
```

### `game/levels/rescue.gd`  **Rescue**

Fell into a hole with no way out? Fades and puts the player back where they last stood safely.

```gdscript wrap
# values
var _level: Level
var _home := Vector3.ZERO
var _safe: Array[Vector3] = []
var _top := -INF
var _fell := false
var _trapped := 0.0
var _clock := 0.0
var _busy := false
```

```gdscript wrap
# functions
_init(level: Level) -> void
_physics_process(delta: float) -> void
_connected(from: Vector3) -> bool   # Can you still walk from here to where the level began?
_bring_back(p: Player) -> void
```

### `game/levels/space.gd`

"the_finals": find the shapes in the sky. Each one builds a little more road to the door.

```gdscript wrap
# values
static var SHAPES
static var AIM
static var HUSH
static var ISLAND := 5.0
var step := 0
var shape: Node3D
var gaze := 0.0
var ready_to_look := false
var _places: Array[Vector3] = []
var _star_mat := StandardMaterial3D.new()
var _glass := ShaderMaterial.new()
```

```gdscript wrap
# functions
start() -> void
_sky() -> void
_disc(at: Vector3, radius: float) -> void
_next_shape() -> void
_physics_process(delta: float) -> void
_found() -> void
_road(a: Vector3, b: Vector3) -> void   # One ribbon of glass from one island to the next. It bends a little, and it widens where it meets them.
_door() -> void
bot_step(bot: Node, delta: float) -> bool
```

## Places you watch

### `game/cutscenes/bakc.gd`

Main menu. What it offers depends on where you are in the story.

```gdscript wrap
# values
static var PAN   # The security camera from the original: [seconds, yaw]. It turns, stops, and turns back.
var _menu := Kit.stage()
var _buttons: Array[Button] = []
var _cam := Camera3D.new()
var _time := 0.0
var _crt := ColorRect.new()
var _dead := false
var _sevens := 0
```

```gdscript wrap
# functions
_ready() -> void
_screen() -> void
_city() -> void
_build() -> void
static logotype(width: float) -> Control   # The Underfang logo with PROLOGUE under it, like the original.
_add(v: Control, text: String, action: Callable, middle := false) -> void
show_panel(p: Control) -> void
_erase() -> void
_unhandled_key_input(event: InputEvent) -> void   # Seven, twice.
bot_menu() -> void   # Used by the test bot.
_process(delta: float) -> void
```

### `game/cutscenes/entity_courage.gd`

The Entity talks about Gale.

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/exterior.gd`

Outside the school. What you saw on the way home.

```gdscript wrap
# functions
play() -> void
_afternoon(school: Node3D) -> void   # The model comes without shadows. Half past four on a school day has long ones.
```

### `game/cutscenes/first_animation.gd`

Run 3 begins. Someone who thinks he is your cousin opens his eyes.

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/game_intro.gd`

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/gamedev_intro.gd`

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/jumpscare_scene.gd`

After the bite: on your side on the floor of the cave, watching it walk away.

```gdscript wrap
# functions
play() -> void
_beat(after: float) -> void
_floor(p: Vector3) -> Vector3
```

### `game/cutscenes/saved_data.gd`

Fake data recovery. In run 3 it finds one more user.

```gdscript wrap
# values
static var RUN1
static var RUN3
```

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/story.gd`

You fall asleep in the garden.

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/the_actual_end.gd`

```gdscript wrap
# values
var _room := TextureRect.new()
var _screen := Kit.stage()
```

```gdscript wrap
# functions
play() -> void
_see(blur: float, glare: float, time: float) -> void
_blink() -> void
_rewind(files: Array, memories: int, deaths: int) -> void
_above(roll: Control, l: Label, y: float, gap: float) -> float
```

### `game/cutscenes/the_cinema.gd`

It was only a film. Then you fall out of your seat.

```gdscript wrap
# values
static var SEAT := Vector3(-1.389, 0.95, 14.381)
var _screen := StandardMaterial3D.new()
var _glow: OmniLight3D
var _bright := 1.0
var _time := 0.0
```

```gdscript wrap
# functions
play() -> void
_fade(title: Label3D, text: String) -> void
_film() -> void   # The last pictures of the film go by while you are still waking up.
_process(delta: float) -> void
_drop() -> void   # The seat lets go of you. The hall gets smaller above.
```

### `game/cutscenes/the_death.gd`

"All of that because of a spider." Used three times: end of run 2, middle and end of run 3.

```gdscript wrap
# values
static var HIM := Vector3(5, 0.2, 6)
```

```gdscript wrap
# functions
play() -> void
_leaves() -> void   # The garden lets go of its leaves, one at a time.
_marked() -> void   # The end of run 2. It ends in the dark the next menu is made of, on the same heartbeat.
_memory() -> void
_wake_up() -> void
```

### `game/cutscenes/the_end.gd`

```gdscript wrap
# values
static var BODY
static var NOTICE
static var PACE := 52.0   # pixels a second
var _screen := Kit.stage()
```

```gdscript wrap
# functions
play() -> void
_credits() -> void
_text(words: String, size: int, y: float, on: Control = _screen, width := 1280.0) -> Label
_fade(what: Array, to: float, time: float) -> void
```

### `game/cutscenes/the_liminal.gd`

Falling past clouds. The Entity finally speaks.

```gdscript wrap
# values
static var PLACES
var _groups: Array[Node3D] = []
var _speed := 8.0
var _time := 0.0
```

```gdscript wrap
# functions
play() -> void
_sky() -> void   # The original's sky: soft noise from black through slate blue to white.
_clouds() -> void   # Fog, gathered where the five balls of the original's cloud sit around their middle.
_respawn(group: Node3D) -> void
_process(delta: float) -> void
```

### `game/cutscenes/the_reality.gd`

The emergency exit opens onto nothing: the seventeenth floor of a building nobody finished.

```gdscript wrap
# values
static var FLOOR := 81.7
static var STREET := 16.6
static var EYE := 1.62
```

```gdscript wrap
# functions
play() -> void
_fall(edge: Vector3, wind: AudioStreamPlayer) -> void   # First you tip over like a falling tree. Then your feet leave the edge and gravity does the rest.
```

### `game/cutscenes/the_reality_2.gd`

"Don't you wonder what's inside?"

```gdscript wrap
# values
var _bell: Node3D
```

```gdscript wrap
# functions
_enter_tree() -> void
play() -> void
_toll(near: Vector3) -> void   # A rope creaks somewhere above. You look up. It has been falling for a while already.
```

### `game/cutscenes/warning.gd`

```gdscript wrap
# functions
play() -> void
```

### `game/cutscenes/win.gd`

You died, so you win.

```gdscript wrap
# values
static var FIRST
static var LATER
```

```gdscript wrap
# functions
play() -> void
```

## Who lives there

### `game/actors/figure.gd`  **Figure**

One of the faceless people. It comes closer while nobody is looking at it, and stops when you turn around.

```gdscript wrap
# signals
touched
```

```gdscript wrap
# values
static var REACH := 1.25
var awake := false
var speed := 2.3
var player: Player
var model: Node3D
var body: ShaderMaterial
var errand := Vector3.INF   # Somewhere to stroll to, looked at or not.
var listening := false   # True while the player talks to them.
var _turn := INF   # which way to turn to while standing
var _path := PackedVector3Array()
var _think := 0.0
var _sting := 0.0
var _seen := true
var _pace := 0.0
var _phase := randf() * TAU
var _head := 0.0
var _drop := INF
```

```gdscript wrap
# functions
_ready() -> void
static dress(m: Node3D, color := Color(0.78, 0.76, 0.74), unlit := 0.0) -> ShaderMaterial   # The model has no skeleton: its shader does the walking.
paint(color: Color) -> void   # Paints the whole figure one flat colour.
seen() -> bool
talks(answer: Callable) -> void   # Lets the player talk to them. `answer` returns the lines, written like the ones of UI.say.
_talk(answer: Callable) -> void   # They finish their step and turn to you. Afterwards they go back to what they were doing.
stroll(to: Vector3) -> void
_process(delta: float) -> void
_walk(goal: Vector3, fast: float, delta: float) -> void
_flat(p: Vector3) -> float
look_toward(p: Vector3) -> void
```

### `game/actors/interactable.gd`  **Interactable**

Anything the player can use. The player picks the one closest to the centre of view.

```gdscript wrap
# signals
used
```

```gdscript wrap
# values
@export var prompt := "Look"
@export var reach := 2.6
@export var enabled := true
@export var one_shot := false
```

```gdscript wrap
# functions
_ready() -> void
use() -> void
static add(parent: Node, at: Vector3, text: String, on_use: Callable, once := false, how_far := 2.6) -> Interactable
```

### `game/actors/player.gd`  **Player**

First-person body: walk, run, crouch, hold your breath, carry a jar of fireflies.

```gdscript wrap
# values
static var WALK := 3.1
static var RUN := 5.9
static var CROUCH := 1.6
static var STAND_HEIGHT := 1.72
static var CROUCH_HEIGHT := 1.0
@export var has_jar := true
@export var can_run := true
var frozen := false
var light_on := true
var speed_scale := 1.0
var stamina := 1.0
var holding_breath := false
var tuning := {}   # What mods change about the body. 1.0 is the normal game.
var _exhausted := false
var _pitch := 0.0
var _bob := 0.0
var _step := 0.0
var _shake := 0.0
var _target: Interactable
var _crouched := false
static var STEP := 0.48
var _eye_height := 1.6
var _from := Vector3.ZERO  # body position at the last two physics ticks
var _to := Vector3.ZERO
var _eye_y := INF
var _grace
var _sticky := false       # gliding down over the edge of a step
```

```gdscript wrap
# functions
_ready() -> void
grounded() -> bool
active() -> bool
noise() -> float   # How far away a listener can hear the player right now, in metres.
visibility() -> float   # How easily the player is seen: 1 = walking with the light on.
shake(amount: float) -> void
teleport(where: Vector3, yaw := INF) -> void
face(point: Vector3, time := 0.5) -> void
knock_down(time := 0.5) -> void   # Knocked onto your back. get_up() is the way out of it.
lie_down() -> void   # On your side on the floor, before get_up().
get_up(time := 2.4) -> void
_unhandled_input(event: InputEvent) -> void
_look(v: Vector2) -> void
_process(delta: float) -> void
_physics_process(delta: float) -> void
_step_up(wish: Vector3) -> void   # Stairs and kerbs: lifts the body to the height of the step. Walking does the rest, so speed never jumps.
_update_crouch(delta: float, want: bool) -> void
_update_breath(delta: float, on: bool, running: bool) -> void
_steps(delta: float, speed: float) -> void
_floor_kind() -> String   # What you are standing on. Big maps know it for every triangle (see tools/build_floors.gd), the rest is one material.
_camera(delta: float, speed: float, on: bool) -> void   # Runs every drawn frame, between physics ticks, so movement is smooth on any monitor.
_find_target(on: bool) -> void
```

### `game/actors/spider.gd`  **Spider**

Nearly blind. Hunts by sound, confirms by sight, gives up if you are patient.

```gdscript wrap
# signals
caught
noticed
```

```gdscript wrap
# values
var mode := Mode.ASLEEP
var roam_points: Array[Vector3] = []
var skill := 1.0   # Raised by each death.
var deadly := true
var player: Player
var _patience := 0.0
var _last_heard := Vector3.ZERO
var _skitter := 0.0
var _anim: AnimationPlayer
var _stuck := 0.0
var _from := Vector3.ZERO
var _rest := Vector3.ZERO
var _base := Basis()
var _up := Vector3.UP
var _lift := 0.0
var _pace := 0.0
var _held := false   # moved by maul(), not by its own legs
```

```gdscript wrap
# functions
_ready() -> void
static dress(model: Node3D, glow := 0.12) -> void   # The model was exported as pure metal, which has nothing to reflect in a cave and turns black.
wake() -> void
distance() -> float
_play(anim: String, speed := 1.0) -> void
_pick_point() -> void
_sees() -> bool
_process(_delta: float) -> void   # Moves the body smoothly between physics ticks.
_stand(delta: float) -> void   # Its legs are longer than its body: lean with the ground so they stay on top of it.
_physics_process(delta: float) -> void
_notice() -> void
_start_chase() -> void
maul() -> void   # Caught: it rears up, and then it is on you. Same place, same light, no cut.
stalk(time := 2.0) -> void   # Walks out of the dark behind you, slowly enough to be heard first.
release() -> void
_move(delta: float) -> void
```

### `game/actors/stain.gd`  **Stain**

Blood that follows the ground, bump for bump.

```gdscript wrap
# values
const N := 14
```

```gdscript wrap
# functions
static lay(parent: Node3D, at: Vector3, size := 1.0, ignore: Array[RID] = []) -> Stain
```

## Menus and screens

### `game/ui/controls_panel.gd`  **ControlsPanel**

Click a key, then press the new one. Escape cancels.

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
var _waiting := {}   # {"action", "pad", "button"} while listening for a key
var _buttons := []
```

```gdscript wrap
# functions
_ready() -> void
_small(b: Button) -> void
_exit_tree() -> void
_refresh() -> void
_listen(action: String, pad: bool, b: Button) -> void
_input(event: InputEvent) -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/debug_menu.gd`  **DebugMenu**

The original's debug menu. Press 7 twice in the main menu to unlock it, then the key left of 1 to open it.
It is locked again every time the game starts.

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
static var VERSION := "2.0"
static var CREATED := "2026-12-03"
static var AUTHOR := "Zetsukae"
static var COMMANDS := "quit, reboot, freecam, clear, help, scenes, goto <scene>, restore"
static var unlocked := false
static var endless_stamina := false
static var invincible := false
static var lines: PackedStringArray = []
var _fps := _text(18, Color(0.35, 1.0, 0.45))
var _log := _text(15, Color.WHITE)
var _build := _text(15, Color.WHITE)
var _command := LineEdit.new()
```

```gdscript wrap
# functions
static write(message: String) -> void
static _text(size: int, color: Color) -> Label
_ready() -> void
_shade(parent: Node, color: Color) -> ColorRect
_exit_tree() -> void
_process(_delta: float) -> void
_run(typed: String) -> void
_free_cam() -> void
_stamina() -> void
_invincible() -> void
_scenes() -> void
_reboot() -> void
_quit() -> void
_delete() -> void   # Only ever touches this game's own save files, and keeps a backup ("restore" brings it back).
_input(event: InputEvent) -> void
```

### `game/ui/dev_menu.gd`  **DevMenu**

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
static var LISTS
```

```gdscript wrap
# functions
_ready() -> void
_exit_tree() -> void
_jump(phase: String, id: String) -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/dialogue_box.gd`  **DialogueBox**

lines: Array of ["Speaker", "text"] or {"choice": ["a", "b"], "replies": [[...], [...]]}

```gdscript wrap
# signals
done(choices: Array)
_next
```

```gdscript wrap
# values
static var PALE := Color(0.87, 0.83, 0.77)
static var RED := Color(0.78, 0.36, 0.5)
static var COLD := Color(0.6, 0.78, 0.8)
static var SPEAKERS
var auto := false
var _picked: Array = []
var _who := _label(21)
var _text := _label(30)
var _hint := _label(15)
var _options := Kit.column(4)
var _typing := false
```

```gdscript wrap
# functions
static _ink() -> Font
static _label(px: int) -> Label
_ready() -> void
run(lines: Array) -> void
_run(lines: Array) -> void
_speak(who: String, text: String) -> void
_choose(options: Array) -> int
_wait(t: float) -> void
_input(event: InputEvent) -> void   # The keys you walk with move through the choices. A controller already does that by itself.
_unhandled_input(event: InputEvent) -> void
advance() -> void
```

### `game/ui/encounter.gd`  **Encounter**

A conversation with an intrusive thought. Answer honestly to loosen its grip,
then keep your heartbeat steady while it pushes back.

```gdscript wrap
# signals
done(won: bool)
_picked(i: int)
_pulse_done(hits: int)
```

```gdscript wrap
# values
static var WINDOW := 0.2
static var LIT := Color(0.65, 0.29, 0.42)
static var UNLIT := Color(0.16, 0.13, 0.15)
var _t: Dictionary
var _grip: int
var _calm: int
var _calm_max: int
var _used_memories := 0
var _art: ThoughtArt
var _line := Kit.wrapped("", 34)
var _info := Kit.label("", 14, Kit.DIM, Kit.plain())
var _menu := BoxContainer.new()
var _you: HBoxContainer
var _it: HBoxContainer
var _rings: Array[float] = []   # seconds until each beat
var _hits := 0
var _pulsing := false
var _pulse_speed := 1.0
var _flash := 0.0
```

```gdscript wrap
# functions
_init(id: String) -> void
_ready() -> void
_meter(title: String, count: int, right: bool) -> HBoxContainer   # A row of the same rounded blocks as the stamina bar.
_exit_tree() -> void
_run() -> void
_close() -> void
_memories_left() -> int
_use_memory() -> void
_answer(answers: Array) -> void
_bars_update() -> void
_show(text: String, hold: float) -> void
_ask(options: Array, big := false) -> int
_pulse(count: int, speed: float) -> int
_process(delta: float) -> void
beat() -> void
_unhandled_input(event: InputEvent) -> void
_draw_pulse(c: Control) -> void
```

### `game/ui/free_cam.gd`  **FreeCam**

Debug camera. Move with WASD, E and Q, look with the mouse, wheel changes the speed.

```gdscript wrap
# values
static var active: FreeCam
var speed := 6.0
var _player: Player
```

```gdscript wrap
# functions
_ready() -> void
stop() -> void
_exit_tree() -> void
_unhandled_input(event: InputEvent) -> void
_process(delta: float) -> void
```

### `game/ui/fx.gd`  **FX**

Autoload "FX": the original VHS camera over the 3D view. Never touches the UI layer above.

```gdscript wrap
# values
var _rect := ColorRect.new()
var _mat := ShaderMaterial.new()
var _glitch := 0.0
var _hold := 0.0
var _on := true
```

```gdscript wrap
# functions
_ready() -> void
_apply() -> void
off() -> void   # Hides the camera effect until the next look().
look(params := {}) -> void
tween(param: String, to: float, time := 1.0) -> void
glitch(amount := 1.0, seconds := 0.35) -> void   # A burst that fades out. Capped when "reduce flashing" is on.
_process(delta: float) -> void
```

### `game/ui/journal.gd`  **Journal**

Memories, papers, and where points are spent.

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
static var ABOUT
static var STARS := 7   # As many fit next to the title. After that they are counted.
var _list := Kit.column(0)
var _page := Control.new()
var _self: VBoxContainer
var _turn: Tween
```

```gdscript wrap
# functions
_ready() -> void
_stars(row: Control) -> void
_at(stage: Control, c: Control, r: Rect2) -> void
_exit_tree() -> void
_entry(title: String, text: String, machine: bool) -> void
_show(text: String, machine: bool) -> void
_fill_self() -> void
_input(event: InputEvent) -> void   # Before the buttons get it: they would use Tab to jump to the next one.
```

### `game/ui/keypad.gd`  **Keypad**

Digits by click, keyboard or gamepad. Checks itself once enough digits are in.

```gdscript wrap
# signals
done(ok: bool)
```

```gdscript wrap
# values
static var WRONG
var _code: String
var _typed := ""
var _busy := false
var _display := Kit.label("", 30, Kit.BONE, Kit.plain())
var _info := Kit.label("Enter the PIN", 13, Kit.DIM, Kit.plain())
```

```gdscript wrap
# functions
_init(code: String) -> void
_ready() -> void
_exit_tree() -> void
_refresh() -> void
_press(d: String) -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/kit.gd`  **Kit**

Small helpers so every menu shares the original game's look.
The original was laid out on 1152x648. stage() and put() take those same coordinates.

```gdscript wrap
# values
static var BONE := Color(1, 1, 1)
static var ROSE := Color(0.72, 0.2, 0.05)
static var DIM := Color(1, 1, 1, 0.55)
static var COLD := Color(0.86, 0.9, 0.9)
static var GREY := Color(0.02, 0.02, 0.022, 0.62)
const K := 10.0 / 9.0
```

```gdscript wrap
# functions
static hand() -> Font
static title_font() -> Font
static plain() -> Font
static _px(size: float) -> int
static label(text := "", size := 22, color := BONE, font: Font = null) -> Label
static wrapped(text := "", size := 22, color := BONE, font: Font = null) -> Label
static hud(size := 15, color := BONE) -> Label   # Small text drawn straight over the game.
static style(bg: Color, pad := 10.0, radius := 0) -> StyleBoxFlat
static button(text: String, pressed: Callable, size := 16) -> Button   # A small flat button.
static choice(text: String, pressed: Callable, size := 36, middle := false) -> Button   # A line of a menu: just handwriting. The fang from the logo points at the one you are on.
static _wire(b: Button, pressed: Callable) -> Button
static panel(bg := GREY, pad := 18.0) -> PanelContainer
static block(title: String) -> VBoxContainer   # A heading with a thin line under it, and room for rows.
static column(gap := 8) -> VBoxContainer
static row(gap := 12) -> HBoxContainer
static fill(c: Control) -> Control
static stage() -> Control
static put(on: Control, c: Control, x: float, y: float, w: float, h: float) -> Control   # Adds c to a stage at the original game's coordinates.
static picture(file: String) -> TextureRect
static backdrop(left := 0.2, right := 0.2) -> ColorRect   # The game behind a menu, out of focus. It fades in.
static modal(child: Control) -> Control   # backdrop() with something centred on it.
static fit(l: Label3D, width: float) -> void   # Shrinks writing in the world until it fits its surface, whatever the language.
static typed() -> Font
static paper(text: String, machine: bool, width: float, size := 24) -> Control   # A torn sheet held by tape, like the notes of the original game. The wide one is for machine text. The writing gets smaller until it fits. The label is meta "ink".
static closes(event: InputEvent) -> bool
static key_name(action: String) -> String
```

### `game/ui/mods_panel.gd`  **ModsPanel**

Every mod in the mods folder, with a switch. Turning one on or off counts from the next start.

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
var _list := Kit.column(14)
var _restart: Button
var _warning
```

```gdscript wrap
# functions
_ready() -> void
_exit_tree() -> void
_fill() -> void
_changed() -> void
_row(m: Dictionary) -> Control
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/note_view.gd`  **NoteView**

Picks the paper up: it swings into view, the writing appears, and it keeps moving a little in your hand.

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
var _id: String
var _sheet: Control
var _shadow := TextureRect.new()
var _ink: Label
var _glow := TextureRect.new()
var _time := 0.0
var _in := 0.0
var _lean := Vector2.ZERO
```

```gdscript wrap
# functions
_init(id: String) -> void
_ready() -> void
_dust(count: int, bright: float) -> CPUParticles2D   # Specks drifting through the light, some behind the paper and some in front of it.
_process(delta: float) -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/pause_menu.gd`  **PauseMenu**

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
var _main: Control
var _last: Control
```

```gdscript wrap
# functions
_ready() -> void
_exit_tree() -> void
_quit() -> void
_sub(type: GDScript) -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/settings_panel.gd`  **SettingsPanel**

```gdscript wrap
# signals
done(result: Variant)
```

```gdscript wrap
# values
static var BLOCKS   # Each block: title, then rows of [text, setting, lowest, highest] or [text, setting].
var _main: Control
```

```gdscript wrap
# functions
_ready() -> void
_row(block: VBoxContainer, r: Array) -> Control
_language(h: HBoxContainer) -> Control
static _knob(radius: int) -> ImageTexture
_open(c: Control) -> void
_exit_tree() -> void
_unhandled_input(event: InputEvent) -> void
```

### `game/ui/thought_art.gd`  **ThoughtArt**

What an intrusive thought looks like: the game's own models and art, seen through the same camera.

```gdscript wrap
# values
static var DARK := Color(0.006, 0.004, 0.005)
var shape := "eye"
var _view := SubViewport.new()
var _cam := Camera3D.new()
var _env := Environment.new()
var _thing := Node3D.new()
var _lens := ShaderMaterial.new()
var _time := 0.0
var _near := -11.0    # how far it has come towards the player
var _goal := 0.0
var _shake := 0.0
var _eyes: Array[Sprite3D] = []
var _crowd: Array[ShaderMaterial] = []
var _legs: AnimationPlayer
```

```gdscript wrap
# functions
_ready() -> void
_air(color: Color, light: float, fog: float) -> void
_model(id: String, at: Vector3, size := 1.0, yaw := 0.0, anim := "") -> Node3D
_lamp(at: Vector3, color: Color, energy: float, reach := 12.0) -> void
_eye(at: Vector3, height: float, strength: float) -> void
_make_eye() -> void
_make_legs() -> void
_make_crowd() -> void
_blacken(m: Node3D) -> void
_make_door() -> void
_make_hall() -> void
_make_kid() -> void
hit() -> void
hurt() -> void
leave() -> void
_process(delta: float) -> void
```

### `game/ui/ui.gd`  **UI**

Autoload "UI": HUD plus every pop-up. Scenes talk to it with simple awaits:

```gdscript wrap
# values
var using_pad := false   # True while the player is on a controller.
var pad := 0   # Which controller.
var gameplay := false   # True while a playable scene is running.
var _blocking := 0
var _mouse_wanted := 0
var _hud := Control.new()
var _prompt := Kit.hud(16)
var _objective := Kit.hud(15)
var _toast := Kit.column(6)
var _notices := Kit.column(6)   # Like _toast, but also seen in menus.
var _stamina := Kit.stage()
var _segments: Array[StyleBoxFlat] = []
var _whisper := Kit.label("", 38)
var _whispering: Tween
var _modals := Control.new()
var _debug := Kit.label("isDebug=true", 12, Color(0.72, 0.72, 0.72, 0.65), Kit.plain())
```

```gdscript wrap
# functions
_ready() -> void
_place(c: Control, preset: int, r: Rect2) -> void
_input(event: InputEvent) -> void
_device(on_pad: bool) -> void
_focus_something() -> void
_on_pad(device: int, connected: bool) -> void
rumble(weak: float, strong: float, seconds := 0.15) -> void
_unhandled_input(event: InputEvent) -> void
_refresh_hud() -> void
is_blocking() -> bool
set_gameplay(on: bool) -> void
free_mouse(on: bool) -> void   # A menu asks for the pointer with true, and gives it back with false.
refresh_mouse() -> void   # The pointer only shows when there is something to click.
clear() -> void   # Removes every pop-up. Called on each scene change; anything awaiting them is dropped.
open(box: Control, pause := true) -> Variant   # Opens a pop-up that has a `done(result)` signal and waits for it.
prompt(text: String) -> void
objective(text: String) -> void   # Shown for a few seconds, and again in the pause menu.
goal() -> String
stamina(ratio: float, shown: bool, exhausted: bool) -> void
toast(title: String, body := "", anywhere := false) -> void
whisper(text: String, seconds := 2.6) -> void   # Large ghostly line in the middle of the screen.
_on_memory(id: String) -> void
say(lines: Array, auto := false) -> Array   # Conversation. Blocks the player unless auto is true. Returns the choices made.
note(id: String) -> void
keypad(code: String) -> bool
encounter(id: String) -> bool
```

## Texts

### `game/story/memories.gd`  **Memories**

Every memory the player can recover. Three memories = one point to spend on yourself.

```gdscript wrap
# values
static var ALL
```

```gdscript wrap
# functions
static title(id: String) -> String
static text(id: String) -> String
```

### `game/story/notes.gd`  **Notes**

Papers and logs. "mono" notes are shown as machine text.

```gdscript wrap
# values
static var ALL
```

```gdscript wrap
# functions
static title(id: String) -> String
static text(id: String) -> String
```

### `game/story/people.gd`  **People**

What the faceless people of the city say when you talk to them, in this order.

```gdscript wrap
# values
static var NOBODY   # On your first visit.
static var WARNING   # When some of them have started to follow you.
static var SOMEBODY   # On your last visit.
static var AGAIN   # When you ask the same one again: on your first visit, and on your last.
```

### `game/story/thoughts.gd`  **Thoughts**

Encounters with intrusive thoughts. In "answers", the first reply is always the honest one
(they are shuffled on screen). Honest replies loosen the thought's grip.

```gdscript wrap
# values
static var ALL
```
