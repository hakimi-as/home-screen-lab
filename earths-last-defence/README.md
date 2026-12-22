# Earth's Last Defence

Your steps charge Earth's shield before tonight's alien raid.

<img src="screenshots/large.png" width="342" alt="Earth's Last Defence, large size">

## What it is

Aliens attack every night, and the only thing standing between them and the planet is how much you walked today. The hero is the shield's charge as a percentage, with energy, the raid strength (4,000) and today's steps underneath.

Widgets can't read Apple Health, so steps are logged by tapping. Reach the raid target and the aliens go home sulking. Miss it and nothing is lost, they just try again tomorrow.

## How it works

- **+1,000 steps** and **+3,000 steps:** log what you walked.
- The shield fills as steps get closer to the raid target.
- Resets each night, no penalties.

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

With 6,000 steps logged the shield hits 100% and the raid is held off.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
