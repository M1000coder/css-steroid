# CSS Steroid

![CSS Steroid hero](assets/hero.svg)

**Tune the gradient, shadow and layout visually — copy CSS that already matches.**

> Proof: every slider updates the live preview and the exact CSS together; presets give you a starting point, not a blank page.
> **Try it: open `index.html`, move one slider, copy the CSS.**

A visual playground for gradients, shadows, border radius and flex/grid layout. Tune it, see it, copy production CSS.

## Problem

Writing gradients, layered shadows and layout rules by trial and error in a stylesheet is slow, and snippet sites rarely combine them into one coherent component style.

## Result

One screen where every slider updates a live preview and the exact CSS at the same time, with presets as starting points and your work saved locally.

## Try it

1. Open `index.html` in any modern browser — no build step, no server, no account.
2. Click **Load sample** to see realistic example data immediately.
3. Change the controls, watch the result update live, then copy or download the output.
4. Use **Export JSON** for a backup and **Import JSON** to restore it on another device.

## Features

- Gradient, shadow and radius playground
- Flex and grid layout lab
- One-click copy-ready CSS
- Named presets you can remix

## How it works

Pick colours and angles for the gradient, dial in shadow offset, blur, spread and opacity, shape the corners, then switch the layout lab between flex and grid. The code panel always shows the combined, copy-ready result.

Your work is saved automatically in browser local storage on this device. Nothing is sent anywhere. The pure calculation engine lives in the page itself and is exercised directly by the test suite, so the numbers you see are the numbers that are tested.

## Tests

```bash
node tests/test.js
```

All tests must pass with a green summary line.

## Honest limits

This generates component-level CSS, not a full design system. Check colour contrast separately before shipping text on a gradient, and test layout in your real content, not only with placeholder boxes.
