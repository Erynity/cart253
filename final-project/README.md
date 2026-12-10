# A Flower Card Gambling Game

Marie Eryne Yow Chok Nee

[View this project online](https://erynity.github.io/cart253/final-project/)

## Description

A Flower Card Gambling Game is a cozy gacha game about collecting flower cards. You spend coins to open seed packs, and each pack gives you one random flower. Flowers come in five rarities, from Common up to Mythical, and every card you pull goes into your flower journal. Can you collect all 15 flowers and find the mythical Valley Lilly flower with only a 0.2% chance of finding it (or 2% with the Gold pack)?

![The flower journal with collected cards](assets/images/mid-game.png)

The journal is the heart of the game. At the start, every slot shows only the back of a card, colored by its rarity. When you pull a flower for the first time, its full-art card appears in its slot. Duplicates stack up with a counter (x2, x3...), and you can sell them for coins to keep opening packs.

The experience I wanted to create is the "just one more pack" feeling of gacha games: the surprise of not knowing what you'll get next, the urge to fill every empty slot, and the choice of what to do with limited coins. Do you open a pack right now, or save up to upgrade your pack's luck? Higher luck levels cost more per pack, but they give you better odds and more coins per second.

### Controls

- **Click the seed pack** (bottom right) to buy and open it. Your new flower pops up on screen.
- **Click anywhere** to close the card and go back to your journal.
- **Click a duplicate card** in the journal to sell one copy. You always keep your last copy.
- **Click the coin** in the top bar to earn 1 coin per click.
- **Click the upgrade button** in the top bar to raise your pack's luck level.
- You also **earn coins every second**, and more at higher luck levels.

### Rarities

| Rarity | Flowers |
|---|---|
| Common | Clover, Daisy, Peony, Poppy, Tulip, Violet |
| Rare | Bluebell, Forget-me-not, Iris |
| Epic | Moonflower, Nova, Orchid |
| Legendary | Goldrose, Sunpetal |
| Mythical | Valley Lily |

### Luck levels

| Level | Pack cost | Upgrade cost |
|---|---|---|
| Basic | 50 | starting level |
| Silver | 100 | 500 |
| Gold | 210 | 1000 |

### Inspirations

- Gacha and card-pack games, and the excitement of opening a new pack, wondering what you will get next?
- Collecting trading cards in a binder, where empty slots make you want to fill the whole page
- My first idea was a mystery seed garden where you grow random flowers, which I cut down to "only" opening packs and collecting the flower cards.

## Attribution

> - This project uses [p5.js](https://p5js.org), created by Lauren McCarthy and the p5.js contributors.
> - The artwork (flower cards, card backs, seed pack, journal, coin and upgrade button) was generated with [Claude](https://claude.ai/) by Anthropic, with my teacher's permission.

## License

> This project is licensed under a Creative Commons Attribution ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)) license with the exception of libraries and other components with their own licenses.
