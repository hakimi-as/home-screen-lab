# DO NOT OPEN

A new suspicious door every day. You will open it.

<img src="screenshots/large.png" width="342" alt="DO NOT OPEN, large size">

## What it is

Each day there is one door, and the widget politely asks you not to open it. Each door has a name, like the Damp Door, and opening it shows the room behind it, like A Very Small Beach, plus a clue.

Collect six clues and you find the secret room. There are 12 rooms to discover in total. Inspecting the door is just for fun and gives you a silly line without using up the day's door.

## How it works

- **Open door:** once a day, reveals the room and a clue.
- **Inspect:** knock on the door for a funny reaction.
- Six clues unlock the secret room.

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

After opening today's door it shows the room behind it and the first clue.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
