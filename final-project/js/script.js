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
let coins = 100;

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

    // Displays journal base image
    if (journalImg) {
        image(journalImg, width / 2, height / 2, journalImg.width * 0.70, journalImg.height * 0.70);
    }

    // Displays pack image
    if (packImg) {
        image(packImg, pack.x, pack.y, pack.w, pack.h);
    }

    // Add top HUD bar
    drawHUD();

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

    // Loads the coin image
    loadImage(cardData.coinImage, (img) => coinImg = img);

    // Loads the journal base image
    loadImage(cardData.journalImage, (img) => journalImg = img);

    // Loads the pack image
    loadImage(cardData.packImage, (img) => packImg = img);

    // Loads all the flower images
    for (let flower of cardData.flowers) {
        loadImage(flower.image, (img) => flower.img = img);
    }

}

/**
 * Top HUD
 */
function drawHUD() {
    push();
    noStroke();
    fill('#B87395');
    rect(0, 0, width, 80);
    pop();

    // Coins Counter
    drawCoins();


}

/**
 * Coins Counter UI
 */
function drawCoins() {
    // Loads coin image
    if (coinImg) {
        image(coinImg, 50, 40, coinImg.width * 0.25, coinImg.height * 0.25);
    }

    push();
    noStroke();
    fill('#FDF8EE');
    textSize(32);
    text(coins, 90, 50);
    pop();
}

