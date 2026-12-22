# Haunted Phone

A polite little ghost lives in your phone and has moods.

<img src="screenshots/large.png" width="342" alt="Haunted Phone, large size">

## What it is

The ghost has a new mood every day, like Giddy, and a haunt level. Leaving it offerings, like a lost sock or half a biscuit, slowly raises your bond with it.

As the bond grows you unlock clues about who the ghost used to be, six in total. Listening closely (the Boo! button) gets you whispers. It never gets angry if you forget about it.

## How it works

- **Give offering:** raises the bond, 3 times a day.
- **Boo!:** listen for a whisper.
- Six clues reveal the ghost's story.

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

After a few offerings the bond is at 28% and the first clue is found.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
