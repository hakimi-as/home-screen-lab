# Space Idiots

Send a very questionable crew on timed space missions.

<img src="screenshots/large.png" width="342" alt="Space Idiots, large size">

## What it is

Your crew is Kevin, Mox and Zara, and none of them should be allowed near a spaceship. Pick a pilot, send them off and a live countdown shows how long until they land.

Missions come in three lengths: Orbit (30 minutes), Moon (2 hours) and Deep space (6 hours). Fuel refills while they are away, and when they come back you collect their cargo and a silly mission report. There are no failures that cost you anything.

## How it works

- **Send probe:** launches the current pilot on a mission.
- **Switch crew:** pick Kevin, Mox or Zara.
- When the countdown ends, collect the cargo and read the report.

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

Kevin is in orbit, so the hero turns into a live 30 minute countdown.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
