# Pocket World

A tiny floating island farm where crops grow in real time.

<img src="screenshots/large.png" width="342" alt="Pocket World, large size">

## What it is

A pixel island floats in a pink sunset sky with a cottage, a windmill and a waterfall. The soil plots on it are your farm. Plant a crop and it really takes 4 hours to grow, so the widget's main job is telling you how many are ready ("2 ready").

Coins, wood and seeds are the three resources. You get free seeds every day, gather wood by tapping, and save up to upgrade your cottage. Levelling up (starting from Camp) unlocks more plots, and the extra large size shows the next upgrade and a small journal.

## How it works

- **Harvest:** collect every ready crop in one tap.
- **Tap a plot:** plant, water or harvest that one plot.
- **Wood:** gather wood.
- **Seeds:** claim the daily free seeds.
- **Upgrade cottage:** costs 80 coins and 12 wood.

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

After gathering wood a few times it is up from 10 to 13.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
