# WidgetVerse

Nine silly little worlds packed into one widget.

<img src="screenshots/large.png" width="342" alt="WidgetVerse, large size">

## What it is

WidgetVerse is the hub. Instead of putting nine widgets on my Home Screen, this one holds all of them and I tap the picture to flip to the next world. Each world keeps its own progress and its own buttons, so Corporate Survival still has Take break and Log meeting, Space Idiots still has Send probe, and so on.

All the worlds share one wallet of Verse coins, and the extra large size shows which world you are on (World 1 of 9) along with your coin count. Nothing punishes you for ignoring it for a few days.

## How it works

- Tap the picture to move to the next world.
- The buttons under the picture belong to whichever world is showing.
- Worlds inside: Corporate Survival, God of Nowhere, Daily Loot, Earth's Last Defence, DO NOT OPEN, Space Idiots, Kingdom of Bad Decisions, The Bunker and Haunted Phone. Each one also lives in this repo as its own widget.

## Sizes

| Small | Medium |
| --- | --- |
| <img src="screenshots/small.png" width="162" alt="Small"> | <img src="screenshots/medium.png" width="342" alt="Medium"> |

| Large | Extra large |
| --- | --- |
| <img src="screenshots/large.png" width="342" alt="Large"> | <img src="screenshots/extraLarge.png" width="342" alt="Extra large"> |

**Lock Screen**

<img src="screenshots/rectangular.png" width="342" alt="Lock Screen">

## After a few taps

After switching worlds a few times it lands on Space Idiots.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
