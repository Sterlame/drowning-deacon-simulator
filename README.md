# Drowning Deacon Simulator

**Play it: https://sterlame.github.io/drowning-deacon-simulator/** (phone or computer, sound on)

A priest loses his faith on the day the land starts to go under. There were seven of them once, who trained together. He goes to find the others.

An isometric story and puzzle game in the browser. All seven chapters can be played from beginning to end, and the last one finishes in one of seven ways, depending on what you do and what you have told people. 

**On a phone:** drag anywhere to walk, and use the red button to act.

**On a computer:** click where you want to walk, or on a person or a thing to go up to it and use it. Hold the button down to steer, which is also how the raft and the car work. On the keys, WASD or the arrows walk, E or Space acts, and Escape opens the menu. Choices can be clicked, or picked with the arrows or the number keys.

**Before you play:** it deals with lost faith, disaster, death, despair and suicide. Chapter four is about suicide, and says so first. If you would like to talk to somebody, [findahelpline.com](https://findahelpline.com/) lists people to call wherever you are.

| | |
| --- | --- |
| 1 | *Thomas*, who has locked himself in the lighthouse |
| 2 | *Jacob*, who is filling sandbags |
| 3 | *Bartholomew*, who saw an angel |
| 4 | *Simon*, who is at a party on a roof |
| 5 | *Matthew*, who is in prison |
| 6 | *John*, who is building a ship |
| 7 | Everybody |

## What this is

An unofficial fan game, inspired by the audio drama [Gospels of the Flood](https://gospelsoftheflood.com/), written and directed by Jonas Kyratzes with music and sound by Chris Christodoulou. **It is not affiliated with or endorsed by them.** It follows the story of the series in newly written words, with nothing quoted or sampled, and the endings are this game's own. The title is a working title, and this is a prototype shared for playtesting. It makes no money and never will. Go and listen to the real thing, it is free.

## Running it yourself

There is nothing to build. From this folder: `python3 -m http.server 8000`, then open `localhost:8000`.

Add `?admin` to the address to get a panel that jumps to any room, solves puzzles and unlocks every part.

| File | What it holds |
| --- | --- |
| `js/story.js` to `js/story7.js` | Every line, one file for each chapter: films, quests, conversations, goals |
| `js/chapter2.js` to `js/chapter7.js` | What happens in each chapter, and its puzzles. Chapter one is in `js/main.js` |
| `js/estate.js`, `valley.js`, `uni.js`, `gaol.js`, `ark.js`, `last.js` | The places in chapters two to seven |
| `js/level.js` | The ground plan as data: heights, crates, people, lamps, buildings |
| `js/places.js` | The sets for chapter one, and what everybody wears |
| `js/scene.js` | Rendering: materials, water, light, moods, figures |
| `js/computer.js` | Mouse and keyboard: finding the way, what's under the pointer, and the menus |
| `js/main.js` | Movement, puzzles, cutscenes, saving |
| `js/breakwater.js` | The way out to the light: the tide's rhythm, the drowned street, the last run |
| `js/audio.js` | Synthesised sound and music, and the player for recorded lines |
| `js/foley.js` | Footsteps, timber, waves, machinery, crowds, and the sounds timed to particular words. `tools/loudness.py` sets the levels |
| `js/admin.js` | The checking panel, shown with `?admin` |
| `js/films.js` | The filmed cutscenes: where each shot stands and how it moves |
| `img/heads/` | The talking heads |
| `js/paintings.js` | The revolt, as still pictures laid out like altarpieces, and the seven endings, which move a little |
| `js/pump.js` | The pump in the hold, and how people bend and lift when they work |
| `js/faces.js` | Everybody's face, as it is when they talk to you. The portraits, the paintings and every cutscene use it |
| `js/path.js` | What he has told people, and which way the ending goes because of it |
| `js/stages.js` | Sets built only to be filmed: the parted sea, the wedding, the plane, the departures hall, the supper, the cell, the schoolroom |

**Pictures:** cutscenes are filmed live in the game's own world. When the camera comes down close, people swap their small heads for the ones they talk with (`near()` in `js/scene.js`). The talking heads in `img/heads/` are the game's own figures built a little finer and drawn at 64 pixels by `tools/heads.js`: six frames each (mouth shut, half open, open, then the same with eyes closed).

**Voices:** none yet, the lines are read. When there are recordings, put the file in `audio/` and write `{ t: 'the line', v: 'file.mp3' }` in place of the line in the chapter's story file, or `['thomas', 'the line', 'file.mp3']` in a conversation. Captions wait for the recording to finish.

**Sound beds:** `audio/` holds four loops (crowd, protest, wireless, tank), made by `tools/beds.py`. The crowds are many murmuring voices from [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0) laid over each other.

three.js is bundled in `vendor/` (MIT). Fonts are Jersey 15 and Pixelify Sans (Open Font License, in `fonts/`, with their licences).

The murmuring voices in `audio/mumble/` were made with Piper (`en_GB-vctk-medium`), a voice trained on the VCTK Corpus, University of Edinburgh, CC BY 4.0. None of it is words. The scripts that made them are in `tools/mumble/`.

## Small things worth knowing
- `{ do: 'candles' }` between two lines of a beat is something the priest does. Add more in `ACTS` in `js/main.js`.
- His thoughts wait to be tapped only when he has stopped to say them. Lines spoken while walking still leave by themselves.
- `audio/collapse.mp3` is made by `tools/collapse.py`. The water is hit at 2.95 s; `SEA` in `js/scene.js` has to match it.
- `**word**` in a conversation is said harder: brighter, with a short breath after it.
- Once the lamp is wound the tower shakes until he reaches the trapdoor. That is `shaking()` in `js/main.js`.
- The title screen stands on the lighthouse and looks at the town (`home()` and `looking()` in `js/main.js`). `PARTS` and `START` are the chapter list; the pictures come from `tools/parts.py`.
- A part opens once you've got to it. The ones that aren't open yet are greyed out and don't say what they're called. With `?admin` it is always open.

## Publishing a new version

Run `python3 tools/stamp.py <any name>` on the copy that goes to GitHub Pages. It puts a version number on every script, so that nobody's browser mixes old files with new ones. The last version before this one is kept on the branch `backup-2026-12-30`.
