# Living Pets

My biggest widget: a full pixel pet that lives on my Home Screen.

<img src="screenshots/large.png" width="342" alt="Living Pets, large size">

## What it is

Living Pets is a Tamagotchi style pet game squeezed into a widget. It starts as an egg that you keep warm until it hatches, then grows through baby, infant, child, teen and adult stages up to the max level.

The creatures are my own designs: Pyrodrake, Nyxclaw, Zenithrix, Verdanix, Rexarion, Boozara and a secret one called Novaith. Each has its own egg and its own look for every stage, plus branching adult forms (hero, chubby, grumpy and legend) that depend on how you raise it. A codex keeps track of the forms you have seen.

The scene is alive too. The sky follows the real time of day and the real local weather (from Open-Meteo, using a rough location rounded to about 1 km), the pet sleeps at night, and there is a party on the last workday of each week. It celebrates Malaysian festivals like Chinese New Year, Hari Raya, Merdeka, Malaysia Day and Deepavali, and every night Claude writes a one line diary entry from the pet's point of view.

The latest version makes the pet bigger in every size, gives the sky layers of clouds and rolling hills, shows the weather (rain, storms, fog) right in the scene, adds meters for the pet's needs, gives each activity its own room, and lets the pet do little idle things when you leave it alone.

It is also tied to my internship. The pet earns coins and XP for every finished workday until 5 Feb 2027 and graduates on the last day, and a daily Gestura streak check-in keeps it happy.

## How it works

- **Home:** warm the egg, then feed, bathe, play with and put the pet to sleep.
- **Eat** and **Play:** food, plus three minigames (Higher or lower, Rock paper scissors and Fishing).
- **Trip:** send the pet away and it comes back with loot and a postcard.
- **Shop:** hats and furniture for the scene.
- **Book:** the codex of every form and generation you have raised.
- A daily gift box, shiny pets and new generations keep it going after max level.
- A Lock Screen buddy version too.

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

The Shop tab, with hats and furniture to buy.

<img src="screenshots/medium-later.png" width="342" alt="Medium after taps"> <img src="screenshots/large-later.png" width="342" alt="Large after taps">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
