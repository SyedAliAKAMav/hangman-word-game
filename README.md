# Hangman — Word Arcade

**One word. Six chances. No second guesses.**

A modern take on the classic Hangman game. Fast, lightweight and built for the browser.

## Why I built this

Hangman was one of my first university programming projects. This version revisits that idea with a modern interface, interactive gameplay and a better user experience.

## What it does

- Three difficulty levels with 30 words across a range of categories.
- Interactive keyboard and physical keyboard support.
- Dynamic SVG illustrations.
- Word categories and optional clues.
- Persistent win/loss statistics and winning streaks.
- Responsive interface across desktop and mobile screen sizes.

## Under the hood

Built with HTML, CSS, vanilla JavaScript and SVG.

The game logic is separated from UI rendering using a pure state-transition function. Player statistics are stored locally in the browser.

No frameworks. No dependencies. No unnecessary complexity.

## Run it locally

Clone the repository:

```bash
git clone https://github.com/SyedAliAKAMav/hangman-word-game.git
cd hangman-word-game
```

Open `index.html` in your browser.

That's it.

## Run the tests

With Node.js 18 or newer installed, run the dependency-free game-logic tests:

```bash
node --test tests/game.test.cjs
```

The tests cover guesses, repeated letters, wins, losses, invalid inputs, completed rounds and word-bank integrity. They test the game rules, not browser rendering.

## What's next

- Integration of the original coursework implementation.

---

A modern, AI-assisted rebuild of my first-semester programming project.
