# The Bunker

A survival bunker that reacts to the real weather in Kuala Lumpur.

<img src="screenshots/large.png" width="342" alt="The Bunker, large size">

## What it is

The bunker's water, power, warmth and air depend on the actual weather outside Kuala Lumpur, which the widget reads from the free Open-Meteo API every half hour. Hot, rainy or windy days each put pressure on a different resource.

You get three repairs a day, and each one fixes whichever resource is weakest. The radio plays silly broadcasts from the outside world. Nothing breaks permanently if you leave it alone.

## How it works

- **Repair:** fixes the weakest resource, 3 times a day.
- **Radio:** tune in for a random broadcast.
- Weather updates every 30 minutes from Open-Meteo (no API key).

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

After the day's repairs water is up to 65% and power to 55%.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
