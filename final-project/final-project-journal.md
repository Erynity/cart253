[<- Back](/README.md)

# Final Project Journal

## Week 1 | Wednesday, November 18th, 2026

![Blank flower journal](assets/images/journal-blank.png)

This week was all about brainstorming. I was thinking about what I like and what I would actually want to create, and I was really inspired by the games I like to play, which are farming simulators. I love Stardew Valley, Animal Crossing and Hello Kitty Island Adventure, so I thought, why not combine everything together?

My first idea was a farming game with a girl who could lose health. Bees, or bugs, would attack the plants, and she could hit them, but if a bug hit her, she would take damage and lose health. Once a plant died, the player would have to click on it to remove it and get a clean plot, so they could plant a new seed from a seed pack. There would also be a collection where she could choose which seed to plant in which plot.

The seed packs were the part I was most excited about. As a gacha player myself, I wanted the player to feel the way I felt: wanting to open the next pack and complete the collection. I also play Genshin Impact, and I think gacha games like Genshin hook people so much because of exactly that feeling. You want more, and you never know what you're going to get next. It's kind of like gambling, which honestly isn't good, but it exists. Since I saw how well it works for Genshin Impact, I wanted to create something similar that could hook a player base.

For the art style, I wanted something cozy and soft, so I chose mostly pastel colors. The look actually came from a game I used to play a lot when I was little, called MovieStarPlanet. It's kind of 3D represented in 2D, so I thought I could do something like that, with details like the grey background when a card is opened. For the mythical flower, I chose lily of the valley, because it's my favorite plant, but it's also very toxic. So in my head, it's a really rare flower to get, because you don't really want to come across it.

To be honest, generating the pictures with AI was really fun, because I could see my vision come to life, even though my art ability is limited. I probably could have drawn them myself, I just didn't have the time.

The hardest part this week was structuring the JSON. There was a lot of repetitive stuff, and I went back and forth a lot because I didn't know how to arrange the data. Should I make an array inside an array, where the first array holds levels one, two and three, with the information inside each one? Or should the first array hold Common, Rare and Epic, with the flowers inside each? Or should I just make one object per flower, with its rarity in it? I also wasn't sure how I would use each option in my code.

In the end, I chose to make each flower its own object, instead of having the rarities with the flowers inside them, because I thought that would be too much. Just having a list of flower objects was easier, and I could access each flower more directly.

## Week 2 | Wednesday, November 25th, 2026

![Flower card game](assets/images/my-game.png)

Week 2 is when I realized my project was a bit too big. During week 1, I was generating the images with AI, and I realized everything was going to take a long time. So I started cutting things down and asking myself: how am I going to do this, and what am I going to keep? I decided that the most interesting part was the seed pack opening, the gacha, so I kept only the packs and the journal. That's what I was most interested in anyway, because I also wanted to know if it's hard to make, since a lot of gacha games have been really popular recently.

So I cut the parts of the farming game that weren't really interesting to me. The bugs and the health system were some of the first things to go. It wasn't as simple as opening a pack and having the flower there. I would have had to keep track of health, fighting, hitboxes and so on. Also, it's not really the type of game I like the most.

The hardest thing to let go of was the idea of growing the flowers. I thought it would be really fun, because the plants would have gone through stages, like stage one, two and three, as they grew. They could also dry out, and you would have to water them. I really wanted to have that too, because I like seeing progression, but it was just too much.

To be honest, the pack opening was the core of the farming game anyway. It was the core idea I started with, and it's the part that really hooked me. Once I cut things down, the first thing I built was, of course, the cards. I like to work on the visuals first and the logic after, because it feels more interactive, especially as someone who wants to go into UI design.

Then I ran into a problem with versions. At first, I tried what my teacher showed in his videos. I did exactly what he did, but I kept getting errors. So I Googled it and found out that I had installed p5 version 2, and my teacher was probably using version 1, where loading files works differently. I checked, and it was true, so I had to figure out how to load my files the way version 2 does it, which was different from what the class showed.

Looking back on this week, I learned that experience really helps when planning a project, and I now know more about how to plan one. You start by thinking about what's going to be in it, like the data. It's always good to start small and build on top of that, instead of making things complicated too quickly. Otherwise you burn out, or the project gets messy. It's also nice to have a core first and add to it afterwards. For example, I made the pack opening my core, and then I could add an upgrade and other fun things on top.

## Week 3 | Wednesday, December 2nd, 2026

![Flower card pack opened](assets/images/my-game-pack-opened.png)

With the cards ready, this week I built the base of the game: loading the JSON with callbacks, the HUD and coins, opening packs, the rarity roll and the luck upgrade.

The rarity roll works like this. First, I roll a random number between 0 and 1. Then an if/else-if chain compares it to the odds of the pack. Each check adds up the odds so far: if the number is under the Common odds, it's Common. Otherwise, if it's under Common plus Rare, it's Rare, and so on up to Mythical. Then `getRandomFlower(rarity)` picks a random card number in that rarity's range (Common is 0 to 5, Rare is 6 to 8, and so on) and returns that flower from the flowers list in `cards.json`.

For the packs, I initially wanted three different ones for the player to choose from. But then I thought, that's a lot of choices. If all three are available at once, the player will pretty much never buy the small ones. Why would you, when you have access to the bigger, better one? So I put that idea aside and made one base pack that can be upgraded. I thought it would also be more interactive, and it adds to the progression of the game.

I was really excited when the game started coming together, especially when the seed pack became interactive. You hover over it and see that it's clickable, you click it, and you actually see the random flower. Before having the visuals, I was relying on the console, which isn't really visual. To make it feel more like real games, where the background blurs when a pop-up appears, I added a black overlay at about 80% opacity behind the card. It gives that effect of "oh, it just popped up!"

The hardest bug was with the text. It was quite confusing, because adding more code made other parts break. At one point I was adding text, and the whole HUD disappeared. I was panicking, because I thought I broke my whole code, and I was so confused about what happened. So I erased what I wrote, and it worked. When the HUD came back, I was relieved, but then I had to think about how to add the text again and what my error was. Then I wrote it again, and it magically worked. I'm still not sure what happened. It was probably a syntax error somewhere.

This week also made me compare JavaScript with Java. JavaScript is way more simplified. It's so simplified that it's harder to understand. Java has a lot more to it. Yes, it's longer, but at least you understand what's going on. JavaScript simplifies things a bit too much. But I really enjoyed using p5. In computer science, you usually look at the logic and how things work, but I hadn't really seen my logic become visuals yet, something pretty that you can see. Now I'm really happy, because I can connect both, and seeing actual results from my code was really fun. I also took a web programming course before, and that knowledge really helped me with this project.

## Week 4 | Wednesday, December 9th, 2026

![Flower card game mid-game](assets/images/mid-game.png)

This last week was all about polishing the game and making it actually playable. I added the journal with card backs and counts, selling duplicates, coins per second, a clickable coin, cost labels, "Not enough coins!" messages and a win message.

It all started when I was playing the game and realized that the player starts with 100 coins, but a pack costs 50. That means they could only open two packs, and then they would get stuck because they couldn't get any more money. So I decided to give them money over time. But that also wasn't enough, because it took a long time. So I added a cookie-clicker kind of thing: when you click on the coin, it gives you coins one by one. That also adds to the grinding part of the game. To get more money, I also thought players should be able to sell their duplicates, because what are you going to do with all of them? Unless you want to collect everything and see how your flowers are distributed, which would also be fun.

I chose to sell from the journal instead of using a button because it was more straightforward and less of a hassle. A button would have raised too many questions. Do I have a button for each card? Do I have one button that sells everything? What if the player wants to keep their duplicates? A button would also take up more space in the UI, and it wouldn't be very neat. Nowadays, games have neater UIs. The cards were already there, so I made it so you just click a card directly to sell it.

A button would also have meant generating more pictures with AI. It's fun, but I don't like the idea that it damages the environment. If I had drawn my own pictures, it would have taken a long time, which is why I used AI. But I tried to use it as little as I could, because of the water it uses and such.

Finally, I really wanted to have a win message at the very end of the game. If there's no end goal, then what did you do all that for? That's the role of the win message: so that players feel like they achieved something when they finish.

If I had more time, I would save the player's progress. Right now, when you refresh the page, the game restarts. I did that on purpose, in case the player wants to start again. It's not a very long game: you have to wait a bit, but you can finish it in a day, so if you want to restart, you just refresh. But with more time, I would probably use cookies or something similar so the session is saved with all the data, and add a reset button for starting over. I would also add more animations.

At the end of this week, we also had our final presentation in class, and it went really well. Overall, I'm pretty proud of my own project for my ability.
