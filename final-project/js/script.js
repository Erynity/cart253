/**
 * Final project
 * Marie Eryne Yow Chok Nee
 *
 * Title:
 * A Flower Card Gambling Game
 * 
 * Description: 
 * Click to buy, open a flower pack. 
 * Inside you can get different seed rarity. 
 * Can you collect all the flowers?
 * 
 * Credits:
 * - p5.js, created by Lauren McCarthy and the p5.js contributors
 *   https://p5js.org/
 * 
 * - Artwork generated with Claude by Anthropic
 *   https://claude.ai/
 */

"use strict";


/*
 * ====================================== VARIABLES ======================================
 */

/**
 * Variables
 */
// Flower data
let cardData;
let journalImg;
let packImg;
let coinImg;
let packUpgradeImg;
let coins = 100;

// Coin button position and size (click it to get 1 coin)
let coinButton = {
    x: 50,
    y: 40,
    size: 64,
    hitSize: 70, // a bit bigger than the image so it's easier to click
    clickTimer: 0 // makes the coin shrink for a few frames when clicked
};

// Pack upgrade button position and size (on the right side of the top bar)
let packUpgrade = {
    x: 1772,
    y: 38,
    w: 264,
    h: 352,
    // Clickable size (only the purple button, not the empty space around it in the image)
    hitW: 235,
    hitH: 68
};

// Message that shows for a little bit (ex: "Not enough coins!")
let message = "";
let messageTime = 0; // when the message started showing (in milliseconds)
let messageX = 0; // where the message shows
let messageY = 0;

// Becomes true when you collected all the flowers
let collectionComplete = false;
let winMessageClosed = false;

// Win message box size (it's in the middle of the screen)
let winBox = {
    w: 700,
    h: 300
};

// Pack level you are at (0 = Basic)
let currentPackLevel = 0;

// Holds all the luck levels from JSON
let level;

// The flower you got from the pack
let selectedFlower;

// Pack position and size
let pack = {
    x: 1850,
    y: 1000,
    w: 200 * 0.5,
    h: 280 * 0.5
};


/*
 * ====================================== SETUP ======================================
 */

/**
 * Creates canvas
 */
function setup() {
    currentPackLevel = 0;
    createCanvas(1920, 1080);

    // Asks to load data
    loadJSON("assets/data/cards.json", gotData);

    // Make center of image be at the center
    imageMode(CENTER);
}


/*
 * ====================================== DRAW ======================================
 */

/**
 * Draws items
 */
function draw() {
    // Background color
    background('honeydew');

    // Draws the journal
    drawJournal();

    // Shows selected flower when pack is opened
    displaySelectedFlower();

    // Displays pack image
    if (packImg) {
        image(packImg, pack.x, pack.y, pack.w, pack.h);
        drawPackCost();
    }

    // Add top HUD bar
    drawHUD();

    // Shows the "Not enough coins" message
    drawMessage();

    // Shows the win message on top of everything (even the flower pop-up)
    if (collectionComplete && !winMessageClosed) {
        drawWinMessage();
    }

    // Hand cursor changes
    updateCursor();

    // Gives coin per second, faster when the pack is upgraded (coinInterval is in the JSON)
    if (level && frameCount % level[currentPackLevel].coinInterval === 0) {
        coins++;
    }
}

/*
 * ====================================== FUNCTIONS ======================================
 */


/**
* Saves the loaded JSON into cardData
* and loads all the images
*/
function gotData(data) {
    // Puts the loaded data from loadJSON into data. Then it's put inside cardData var.
    cardData = data;

    // Declaring each level to a path from JSON
    level = [
        cardData.luckLevels[0],
        cardData.luckLevels[1],
        cardData.luckLevels[2]
    ];

    // Loads the coin image
    loadImage(cardData.coinImage, (img) => coinImg = img);

    // Loads the journal base image
    loadImage(cardData.journalImage, (img) => journalImg = img);

    // Loads the pack image
    loadImage(cardData.packImage, (img) => packImg = img);

    // Loads the pack upgrade image
    loadImage(cardData.packUpgrade, (img) => packUpgradeImg = img);

    // Loads all the flower images
    for (let flower of cardData.flowers) {
        loadImage(flower.image, (img) => flower.img = img);

        // Loads the flower card back image
        loadImage(flower.back, (img) => flower.backImg = img);
    }
}

/*
 * ==================== HUD ====================
 */

/**
 * Top HUD
 */
function drawHUD() {
    // Top bar background
    push();
    noStroke();
    fill('#B87395');
    rect(0, 0, width, 80);
    pop();

    // Coins Counter
    drawCoins();

    // Pack Upgrade
    drawPackUpgrade();
}

/**
 * Coins Counter UI
 */
function drawCoins() {
    // Displays coin image (a bit smaller for a few frames after a click)
    if (coinImg) {
        let coinSize = coinButton.size;
        if (coinButton.clickTimer > 0) {
            coinSize = coinButton.size * 0.85;
            coinButton.clickTimer--;
        }
        image(coinImg, coinButton.x, coinButton.y, coinSize, coinSize);
    }

    push();
    noStroke();
    textAlign(LEFT, CENTER);

    // Coins amount
    let textX = coinButton.x + coinButton.size / 2 + 12;
    fill('#ffffff');
    textSize(32);
    textStyle(BOLD);
    text(coins, textX, coinButton.y);
    textX += textWidth(coins) + 12; // moves with the coins number so it doesnt overlap

    // Coins per second, right after the coin count (only once the JSON is loaded)
    textStyle(NORMAL);
    if (level) {
        let coinsPerSecond = 60 / level[currentPackLevel].coinInterval; // ex: 60 / 20 = 3 coins per second
        fill('#FFFFFFB3');
        textSize(20);
        text("+" + coinsPerSecond + "/s", textX, coinButton.y + 2);
        textX += textWidth("+" + coinsPerSecond + "/s") + 24;
    }

    // Hint so the user knows they can click the coin
    fill('#FFFFFFB3');
    textSize(18);
    textStyle(ITALIC);
    text("← click the coin for +1!", textX, coinButton.y + 2);
    pop();
}

/**
 * Displays pack upgrade button
 */
function drawPackUpgrade() {
    if (packUpgradeImg) {
        image(packUpgradeImg, packUpgrade.x, packUpgrade.y, packUpgrade.w, packUpgrade.h);
    }

    // If level didn't load, stop the function
    if (!level) {
        return;
    }

    // Upgrade label on 2 lines to the left of the button
    let title;
    let cost;
    if (currentPackLevel >= level.length - 1) {
        title = level[currentPackLevel].name + " pack"; // if at the last level, shows MAX
        cost = "MAX";
    } else {
        title = "Upgrade to " + level[currentPackLevel + 1].name; // else shows the next level and its cost
        cost = level[currentPackLevel + 1].upgradeCost + " coins";
    }

    let labelX = packUpgrade.x - packUpgrade.hitW / 2 - 16;

    push();
    noStroke();
    textAlign(RIGHT, CENTER);

    // Top line (level name)
    fill('#FFFFFFB3');
    textSize(16);
    textStyle(ITALIC);
    text(title, labelX, packUpgrade.y - 13);

    // Bottom line (cost)
    fill('#ffffff');
    textSize(24);
    textStyle(BOLD);
    text(cost, labelX, packUpgrade.y + 12);
    pop();
}

/**
 * Displays the pack cost right above the pack
 */
function drawPackCost() {
    // If level didn't load, stop the function
    if (!level) {
        return;
    }

    push();
    noStroke();
    fill('#8B4A6B');
    textSize(22);
    textStyle(BOLD);
    textAlign(CENTER, BOTTOM);
    text(level[currentPackLevel].packCost + " coins", pack.x, pack.y - pack.h / 2 - 8);
    pop();
}

/**
 * Upgrades the pack if the player can afford the next level
 */
function upgradePack() {
    // If already at max level, stop the function
    if (currentPackLevel >= level.length - 1) {
        console.log("Pack is already at max level");
        return;
    }

    // Checks if user has enough money for the next level
    let nextLevel = level[currentPackLevel + 1];
    if (coins >= nextLevel.upgradeCost) {
        coins -= nextLevel.upgradeCost; // if true then remove the cost from total coins
        currentPackLevel++; // and go up a level
        console.log("Upgraded to " + level[currentPackLevel].name);
    } else {
        console.log("Not enough coins to upgrade");
        showMessage("Not enough coins!", packUpgrade.x, 120);
    }
}

/*
 * ==================== MESSAGES ====================
 */

/**
 * Shows a message on screen for about 1.5 seconds
 */
function showMessage(text, x, y) {
    message = text;
    messageX = x;
    messageY = y;
    messageTime = millis();
}

/**
 * Draws the message where showMessage said for 1.5 seconds
 */
function drawMessage() {
    // If 1.5 seconds (1500 milliseconds) passed, stop the function
    if (millis() - messageTime > 1500) {
        return;
    }

    push();
    noStroke();
    fill('#8B4A6B');
    textSize(22);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);

    // Keeps the text inside the screen (20px from the edges) if it's too close to a side
    let halfW = textWidth(message) / 2;
    let x = constrain(messageX, 20 + halfW, width - 20 - halfW);

    text(message, x, messageY);
    pop();
}

/**
 * Checks if every flower has been collected at least once
 */
function checkCollection() {
    for (let flower of cardData.flowers) {
        // If one flower is missing, stop the function
        if (!(flower.count > 0)) {
            return;
        }
    }

    collectionComplete = true;
}

/**
 * Win message when you collected all the flowers
 */
function drawWinMessage() {
    // Dark background
    push();
    noStroke();
    fill('#000000CC');
    rect(0, 0, width, height);
    pop();

    // Message box
    push();
    rectMode(CENTER);
    noStroke();
    fill('#FDF8EE');
    rect(width / 2, height / 2, winBox.w, winBox.h, 30);
    pop();

    push();
    noStroke();
    textAlign(CENTER, CENTER);

    // Title
    fill('#8B4A6B');
    textSize(56);
    textStyle(BOLD);
    text("Collection complete!", width / 2, height / 2 - 70);

    // Subtitle
    fill('#B87395');
    textSize(24);
    textStyle(ITALIC);
    text("You collected all 15 flowers", width / 2, height / 2 - 5);
    text("Click the box to keep playing", width / 2, height / 2 + 50);
    text("or refresh to restart", width / 2, height / 2 + 85);
    pop();
}


/*
 * ==================== JOURNAL ====================
 */

/**
 * Draws the journal and the stuff in it
 */
function drawJournal() {
    // If cardData didn't load, stop the function
    if (!cardData) {
        return;
    }

    // Displays journal base image
    if (journalImg) {
        image(journalImg, width / 2, height / 2, journalImg.width * 0.70, journalImg.height * 0.70);
    }

    // Card size in the journal (keeps the 1008x1440 card ratio)
    let cardW = 105;
    let cardH = 150;

    // Displays back card images
    for (let flower of cardData.flowers) {
        if (flower.backImg) {
            image(flower.backImg, flower.x, flower.y, cardW, cardH);
        }

        // Displays front card image on top if you have the flower
        if (flower.count > 0 && flower.img) {
            image(flower.img, flower.x, flower.y, cardW, cardH);

            // Shows how many copies, outside the top right corner of the card
            if (flower.count > 1) {
                push();
                noStroke();
                fill('#8B4A6B');
                textSize(22);
                textStyle(BOLD);
                textAlign(LEFT, TOP);
                text("x" + flower.count, flower.x + cardW / 2 + 4, flower.y - cardH / 2);
                pop();

                // Shows the sell price when hovering a duplicate
                if (isMouseOverCard(flower)) {
                    push();
                    fill('#8B4A6B');
                    textSize(20);
                    textAlign(CENTER);
                    text("Sell +" + flower.sellPrice, flower.x, flower.y + 95);
                    pop();
                }
            }
        }
    }

    // Selling hint under the journal
    push();
    noStroke();
    fill('#8B4A6B');
    textSize(20);
    textStyle(ITALIC);
    textAlign(CENTER, CENTER);
    text("Click a duplicate to sell it", width / 2, 1020);
    pop();
}

/*
 * ==================== PACK OPENING ====================
 */

/**
 * Opens pack
 */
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

                // If flower
                if (selectedFlower.count === undefined) {
                    selectedFlower.count = 1;
                } else {
                    selectedFlower.count++;
                }

                // Checks if you have all the flowers now
                checkCollection();

            } else { // if not enough money, tell the player
                console.log("Not enough coins");
                showMessage("Not enough coins!", pack.x, pack.y - 115);
            }
        }
    }
}

/**
 * Selected Flower shows up
 */
function displaySelectedFlower() {
    if (selectedFlower && selectedFlower.img) {

        // Dark background behind the card
        push();
        fill('#000000CC');
        rect(0, 0, 1920, 1080);
        pop();

        // Displays the flower card in the middle
        image(
            selectedFlower.img,
            width / 2,
            height / 2,
            selectedFlower.img.width * 0.25,
            selectedFlower.img.height * 0.25
        );

    }
}

/**
 * Get random flower base on the rarity
 */
function getRandomFlower(rarity) {
    let randomCard;

    // Picks a random card in the range of that rarity in the flowers list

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

/*
 * ==================== INTERACTIONS EVENTS ====================
 */

/**
 * Returns true if the mouse is inside the pack's rectangle
 */
function isMouseOverPack() {
    if (!packImg) {
        return false;
    }

    return (mouseX > pack.x - pack.w / 2 && mouseX < pack.x + pack.w / 2 &&
        mouseY > pack.y - pack.h / 2 && mouseY < pack.y + pack.h / 2);
}

/**
 * Returns true if the mouse is inside the upgrade's rectangle
 */
function isMouseOverPackUpgrade() {
    if (!packUpgradeImg) {
        return false;
    }

    // Uses hitW and hitH so only the purple button is clickable
    return (mouseX > packUpgrade.x - packUpgrade.hitW / 2 && mouseX < packUpgrade.x + packUpgrade.hitW / 2 &&
        mouseY > packUpgrade.y - packUpgrade.hitH / 2 && mouseY < packUpgrade.y + packUpgrade.hitH / 2);
}

/**
 * Returns true if the mouse is on the coin
 */
function isMouseOverCoin() {
    if (!coinImg) {
        return false;
    }

    return (mouseX > coinButton.x - coinButton.hitSize / 2 && mouseX < coinButton.x + coinButton.hitSize / 2 &&
        mouseY > coinButton.y - coinButton.hitSize / 2 && mouseY < coinButton.y + coinButton.hitSize / 2);
}

/**
 * Returns true if the mouse is on the win message box
 */
function isMouseOverWinBox() {
    return (mouseX > width / 2 - winBox.w / 2 && mouseX < width / 2 + winBox.w / 2 &&
        mouseY > height / 2 - winBox.h / 2 && mouseY < height / 2 + winBox.h / 2);
}

/**
* Returns true if the mouse is on a flower card
*/
function isMouseOverCard(flower) {
    return (mouseX > flower.x - 105 / 2 && mouseX < flower.x + 105 / 2 &&
        mouseY > flower.y - 150 / 2 && mouseY < flower.y + 150 / 2);
}

/**
 * Returns true if the mouse is on a card you have more than 1 of (so you can sell it)
 */
function isMouseOverDuplicate() {
    // If cardData didn't load or the flower pop-up is open, stop the function
    if (!cardData || selectedFlower) {
        return false;
    }

    for (let flower of cardData.flowers) {
        if (isMouseOverCard(flower) && flower.count > 1) {
            return true;
        }
    }

    return false;
}

/**
 * Changes the cursor to a hand when hovering an interactive item
 */
function updateCursor() {
    // If the win message is showing, only the box gets the hand
    if (collectionComplete && !winMessageClosed) {
        if (isMouseOverWinBox()) {
            cursor(HAND);
        } else {
            cursor(ARROW);
        }
        return;
    }

    if (isMouseOverPack() || isMouseOverPackUpgrade() || isMouseOverCoin() || isMouseOverDuplicate()) {
        cursor(HAND);
    } else {
        cursor(ARROW);
    }
}

/**
 * Mouse click actions
 */
function mousePressed() {
    // If the win message is showing, only a click on the box closes it (and the flower pop-up under it)
    if (collectionComplete && !winMessageClosed) {
        if (isMouseOverWinBox()) {
            winMessageClosed = true;
            selectedFlower = undefined;
        }
        return; // clicks outside the box do nothing
    }

    if (isMouseOverPackUpgrade()) {
        upgradePack();
    } else if (isMouseOverPack()) {
        openPack();
    } else if (isMouseOverCoin()) {
        coins++; // gives 1 coin per click
        coinButton.clickTimer = 6; // coin shrinks for 6 frames
    } else {
        if (selectedFlower) {
            selectedFlower = undefined; // closes the pop-up
        } else {
            // Sells a flower if you click on a card that you have more than 1 of
            for (let flower of cardData.flowers) {
                if (isMouseOverCard(flower) && flower.count > 1) {
                    coins += flower.sellPrice; // adds the sell price to total coins
                    flower.count--; // removes 1 from the count
                }
            }
        }
    }
}
