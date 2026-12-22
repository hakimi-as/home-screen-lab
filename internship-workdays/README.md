# Internship Workdays

A boarding pass that counts down the workdays left in my internship.

<img src="screenshots/large.png" width="342" alt="Internship Workdays, large size">

## What it is

This one counts the working days left until my internship ends on 5 Feb 2027. It skips weekends and Kuala Lumpur public holidays, so the number is the real count of days I still have to show up.

It is designed like a boarding pass in midnight blue, ice blue and amber, with ticket notches, perforated dividers and a barcode that doubles as a weekly progress bar (Week 21 of 27). The large size breaks the remaining days down by month and lists the public holidays ahead with how many days until each one.

## How it works

- No buttons needed. It updates itself at midnight.
- **Small:** workdays left and the end date.
- **Medium:** adds the week progress barcode and the holidays left.
- **Large:** adds the month by month breakdown and the holiday list.
- Works on the Lock Screen and in light, dark and tinted modes.

## Sizes

| Small | Medium |
| --- | --- |
| <img src="screenshots/small.png" width="162" alt="Small"> | <img src="screenshots/medium.png" width="342" alt="Medium"> |

| Large | Extra large |
| --- | --- |
| <img src="screenshots/large.png" width="342" alt="Large"> | <img src="screenshots/extraLarge.png" width="342" alt="Extra large"> |

**Lock Screen**

<img src="screenshots/rectangular.png" width="342" alt="Lock Screen">

## Files

- `widget.js` is the widget's code: its state, its buttons and how each size is drawn.
- `widget.json` holds its name, the idea behind it and what it needs (network hosts, location, how often it updates).

_The pictures are drawn by a preview renderer with sample data and a US clock, so dates, weather and units (like °F) can look a little different from what shows on a real phone._
