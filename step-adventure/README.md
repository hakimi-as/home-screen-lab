# Step Adventure

Your steps walk a pixel adventurer along a fantasy trail.

<img src="screenshots/large.png" width="342" alt="Step Adventure, large size">

## What it is

A little adventurer with a red cape walks a trail through six landmarks, and every step you log moves them along it. The hero shows the next landmark and how far away it is, along with your steps today.

The route goes Meadow Gate, Willow Bridge (750 m), Oak Village (2,250 m), Crystal Falls (4,500 m), Mountain Camp (7,500 m) and finally Star Keep at 12,000 m. Reaching a landmark earns XP and coins. Widgets can't read Apple Health, so steps are logged with buttons, and the sky changes with the time of day.

## How it works

- **+500**, **+1,000** and **+2,500:** log your steps.
- **Undo:** take back the last log if you tapped by mistake.
- The extra large size shows the full route with each landmark ticked off.
- Also works as a Control Center button.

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

1,000 steps covers 750 m, so the adventurer has passed Willow Bridge and is heading to Oak Village.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
