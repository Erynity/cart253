# 🌸 Flower Gambling
### Marie Eryne Yow Chok Nee · CART 253 Final Project

<p align="center"><img src="assets/images/my-game.png" alt="My game" width="55%"></p>
<p align="center"><img src="assets/images/my-game-pack-opened.png" alt="My game with the pack opened" width="55%"></p>

▶️ [**Play it**](https://erynity.github.io/cart253/final-project/) · 💻 [**Code**](https://github.com/Erynity/cart253/tree/main/final-project)

---

## 🌱 Genesis

**Idea 1: Mystery Seed Garden**

![Seed garden mockup](assets/images/old-final-project-idea.png)

🌱 Seeds → 🌷 Flowers → 🐝 Bugs → ❤️ Health → 🪙 Coins

❌ Too big

⬇️

**Idea 2: Cut down to just my favorite part**

🎁 Random packs + 📖 Collection journal

---

## 💻 Practice: The Rarity Roll

```js
function openPack() {
    // If packImg didn't load, stop the function
    if (!packImg) {
        return;
    } else {
        // Only open if the click is on the pack
        if (isMouseOverPack()) {
            console.log("Pack clicked!");

            // 1. Checks if user has enough money
            if (coins >= level[currentPackLevel].packCost) {
                coins -= level[currentPackLevel].packCost; // if true then remove the cost from total coins according to the pack level
                console.log("Pack opened");

                // 2. Roll a random number that will represent the rarity
                let roll = random();
                console.log(roll);

                if (roll < level[currentPackLevel].odds.Common) { // If rolled number is less than the Common odds
                    selectedFlower = getRandomFlower("Common"); // Run the function getRandomFlower that randomly picks a common flower
                    console.log("Rarity: Common");
                    console.log("Rolled: " + selectedFlower.name); // Displays it in consol just in case/to debug
                }
                else if (roll < level[currentPackLevel].odds.Common + level[currentPackLevel].odds.Rare) { // If previous didn't work and the roll is less than the Rare threshold
                    selectedFlower = getRandomFlower("Rare"); // Run the function getRandomFlower that randomly picks a Rare flower
                    console.log("Rarity: Rare");
                    console.log("Rolled: " + selectedFlower.name); // Displays it in consol just in case/to debug
                }
                else if (roll < level[currentPackLevel].odds.Common + level[currentPackLevel].odds.Rare + level[currentPackLevel].odds.Epic) { // If previous didn't work and the roll is less than the Epic threshold
                    selectedFlower = getRandomFlower("Epic"); // Run the function getRandomFlower that randomly picks a Epic flower
                    console.log("Rarity: Epic");
                    console.log("Rolled: " + selectedFlower.name); // Displays it in consol just in case/to debug
                }
                else if (roll < level[currentPackLevel].odds.Common + level[currentPackLevel].odds.Rare + level[currentPackLevel].odds.Epic + level[currentPackLevel].odds.Legendary) { // If previous didn't work and the roll is less than the Legendary threshold
                    selectedFlower = getRandomFlower("Legendary"); // Run the function getRandomFlower that randomly picks a Legendary flower
                    console.log("Rarity: Legendary");
                    console.log("Rolled: " + selectedFlower.name); // Displays it in consol just in case/to debug
                }
                else {
                    selectedFlower = getRandomFlower("Mythical"); // Run the function getRandomFlower that randomly picks a Mythical flower
                    console.log("Rarity: Mythical");
                    console.log("Rolled: " + selectedFlower.name); // Displays it in consol just in case/to debug
                }

            } else { // if not enough money, do nothing
                console.log("Not enough coins");
            }
        }
    }
}
```

🎲 Roll 0 to 1 → compare with **added-up odds** → **else if** stops at the first match

Example (Basic pack): roll **0.2** → under **0.75** → 🟢 Common

---

## 🃏 Practice: Picking the Flower

| Rarity | Flowers in my JSON | Basic pack odds |
|--------|--------------------|-----------------|
| 🟢 Common | Clover, Daisy, Peony, Poppy, Tulip, Violet | 75% |
| 🔵 Rare | Bluebell, Forget-me-not, Iris | 20% |
| 🟣 Epic | Moonflower, Nova, Orchid | 4.5% |
| 🟡 Legendary | Goldrose, Sunpetal | 0.47% |
| 🌸 Mythical | Valley Lily | 0.03% |

`getRandomFlower()` → second roll → one flower from `cards.json`

```js
function getRandomFlower(rarity) {
    let randomCard;

    if (rarity == "Common") {
        randomCard = floor(random(0, 6));
    }
    else if (rarity == "Rare") {
        randomCard = floor(random(6, 9));
    }
    else if (rarity == "Epic") {
        randomCard = floor(random(9, 12));
    }
    else if (rarity == "Legendary") {
        randomCard = floor(random(12, 14));
    }
    else if (rarity == "Mythical") {
        randomCard = floor(random(14, 15));
    }

    return cardData.flowers[randomCard];
}
```
It takes the rarity from the roll and picks a random card number in that rarity's range (Common: 0 to 5, Rare: 6 to 8, and so on).

`cardData.flowers[]` code snippet.

```js
"flowers": [
        {
            "name": "Clover",
            "rarity": "Common",
            "price": 30,
            "sellPrice": 15,
            "image": "assets/images/front-clover.png",
            "back": "assets/images/back-common.png"
        },
        {
            "name": "Daisy",
            "rarity": "Common",
            "price": 30,
            "sellPrice": 15,
            "image": "assets/images/front-daisy.png",
            "back": "assets/images/back-common.png"
        },
]
```

## 💭 Analysis

**What keeps players playing**

🎲 **Surprise:** you never know what's next

📖 **Collecting:** you want every flower

🌸 **Rarity:** Valley Lily is the one everyone chases

➡️ *"Just one more pack"*

I want players to feel the surprise of not knowing what's next and the urge to complete their collection, so I made random packs, very rare flowers like the Valley Lily, and a collection to fill.

---

## 🌸 Thank you!

Try it out! -> [**Play it**](https://erynity.github.io/cart253/final-project/)

*Made with p5.js · Artwork generated with Claude*
