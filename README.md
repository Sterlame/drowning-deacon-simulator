# Drowning Deacon Simulator

**Play it: https://sterlame.github.io/drowning-deacon-simulator/** (phone or computer, sound on)

A priest loses his faith on the day the land starts to go under. An old friend has locked himself in the lighthouse. Go and fetch him.

An isometric story and puzzle game in the browser. Chapter one, *Thomas*, is finished and takes about ten minutes. Drag anywhere to walk and use the red button to act, or WASD and E on a keyboard. It deals with lost faith, disaster, death and despair.

## What this is

An unofficial fan game, inspired by the audio drama [Gospels of the Flood](https://gospelsoftheflood.com/), written and directed by Jonas Kyratzes with music and sound by Chris Christodoulou. **It is not affiliated with or endorsed by them.** The chapter follows the events and the argument of the first episode in newly written words: nothing is quoted or sampled. The title is a working title, and this is a prototype shared for playtesting. It makes no money and never will. Go and listen to the real thing, it is free.

## Running it yourself

There is nothing to build. From this folder: `python3 -m http.server 8000`, then open `localhost:8000`.

Add `?admin` to the address to get a panel that jumps to any room, solves puzzles and unlocks every part.

| File | What it holds |
| --- | --- |
| `js/story.js` | Every line: intro, quests, church beats, narration zones, conversations, goals |
| `js/level.js` | The ground plan as data: heights, crates, people, lamps, buildings |
| `js/places.js` | The sets: church, city, tower rooms |
| `js/scene.js` | Rendering: materials, water, light, moods, figures |
| `js/main.js` | Movement, puzzles, cutscenes, saving |
| `js/breakwater.js` | The way out to the light: the tide's rhythm, the drowned street, the last run |
| `js/audio.js` | Synthesised sound and music, and the player for recorded lines |
| `js/foley.js` | Footsteps, timber, waves, machinery, crowds, and the sounds timed to particular words. `tools/loudness.py` sets the levels |
| `js/admin.js` | The checking panel, shown with `?admin` |
| `js/films.js` | The filmed cutscenes: where each shot stands and how it moves |
| `img/heads/` | The seven talking heads |
| `js/stages.js` | Sets built only to be filmed: the parted sea, the wedding, the plane, the departures hall, the road, the hill |

**Pictures:** cutscenes are filmed live in the game's own world. The talking heads in `img/heads/` are the game's own figures built a little finer and drawn at 64 pixels by `tools/heads.js`: six frames each (mouth shut, half open, open, then the same with eyes closed).

**Voices:** none yet, the lines are read. When there are recordings, put the file in `audio/` and write `{ t: 'the line', v: 'file.mp3' }` in place of the line in `js/story.js`, or `['thomas', 'the line', 'file.mp3']` in a conversation. Captions wait for the recording to finish.

**Sound beds:** `audio/` holds four loops (crowd, protest, wireless, tank), made by `tools/beds.py`. The crowds are many murmuring voices from [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0) laid over each other.

three.js is bundled in `vendor/` (MIT). Fonts are Jersey 15 and Pixelify Sans (Open Font License, in `fonts/`, with their licences).

## Small things worth knowing
- `{ do: 'candles' }` between two lines of a beat is something the priest does. Add more in `ACTS` in `js/main.js`.
- His thoughts wait to be tapped only when he has stopped to say them. Lines spoken while walking still leave by themselves.
- `audio/collapse.mp3` is made by `tools/collapse.py`. The water is hit at 2.95 s; `SEA` in `js/scene.js` has to match it.
- `**word**` in a conversation is said harder: brighter, with a short breath after it.
- Once the lamp is wound the tower shakes until he reaches the trapdoor. That is `shaking()` in `js/main.js`.
- The title screen stands on the lighthouse and looks at the town (`home()` and `looking()` in `js/main.js`). `PARTS` and `START` are the chapter list; the pictures come from `tools/parts.py`.
- The list opens once the chapter has been finished. With `?admin` it is always open.
