# Daily Loot

One free mystery chest a day, full of ridiculous collectibles.

<img src="screenshots/large.png" width="342" alt="Daily Loot, large size">

## What it is

Every day there is one chest to open. Inside is one of 28 made up items, like the Spoon With Trust Issues, in four rarities: Common (60%), Uncommon (27%), Rare (10%) and Legendary (3%).

Getting an item you already own turns it into shards, and shards can be spent at the forge to make an item you are still missing. Open a chest seven days in a row and that day's chest is guaranteed to be Rare or better. The larger sizes show your streak, your collection count and a short history of recent finds.

## How it works

- **Open chest:** once per day, resets at local midnight.
- **Forge:** spend shards to craft a missing item.
- Duplicates become shards automatically.
- A 7-day streak guarantees Rare or better.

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

After opening today's chest it shows the new find and the streak goes to 1 day.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
