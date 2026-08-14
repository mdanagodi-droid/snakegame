# snakegame
# 🐍 Snake Game

A simple and interactive **Snake Game** built using **HTML, CSS, and JavaScript**. The game runs directly in a web browser and does not require any backend or database.

## 📌 Project Overview

The Snake Game is a classic arcade game where the player controls a snake and tries to eat food to increase the score.

Every time the snake eats food:

* The score increases.
* The snake becomes longer.
* New food appears at a random location.
* The game gradually becomes faster.

The game ends when the snake hits the wall or its own body.

## 🚀 Features

* 🎮 Keyboard controls
* 📱 Mobile-friendly control buttons
* 🍎 Random food generation
* 🐍 Snake growth
* 📊 Current score
* 🏆 High-score tracking
* 💾 High score stored using Local Storage
* ⚡ Increasing game speed
* 💀 Game-over screen
* 🔄 Restart game option
* 📱 Responsive design

## 🛠️ Technologies Used

| Technology   | Purpose                    |
| ------------ | -------------------------- |
| HTML5        | Game structure             |
| CSS3         | User interface and styling |
| JavaScript   | Game logic                 |
| HTML Canvas  | Drawing the snake and food |
| LocalStorage | Saving high score          |

## 📂 Project Structure

```text
snake-game/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🎮 Controls

### Keyboard

| Key   | Action     |
| ----- | ---------- |
| ↑ / W | Move Up    |
| ↓ / S | Move Down  |
| ← / A | Move Left  |
| → / D | Move Right |

### Mobile

Use the on-screen arrow buttons to control the snake.

## ▶️ How to Run

### Step 1: Download or clone the project

```bash
git clone https://github.com/mdanagodi-droid/snakegame.git
```

### Step 2: Open the project

```text
cd snake-game
```

### Step 3: Run the game

Open:

```text
index.html
```

in any modern web browser.

No server or installation is required.

## 🧠 Game Logic

The game follows this basic process:

```text
Start Game
    ↓
Create Snake
    ↓
Generate Food
    ↓
Move Snake
    ↓
Check Food Collision
    ↓
Food Eaten?
   / \
 Yes  No
  ↓    ↓
Grow   Continue
  ↓
Increase Score
  ↓
Check Wall/Body Collision
    ↓
Collision?
   / \
 Yes  No
  ↓    ↓
Game   Continue
Over
```

## 🏆 Scoring System

The player receives **1 point** every time the snake eats food.

Example:

```text
Food 1 → Score: 1
Food 2 → Score: 2
Food 3 → Score: 3
...
```

The highest score is stored in the browser using Local Storage.

## ⚡ Difficulty System

The game becomes faster as the player's score increases.

For example:

```text
Score 0  → Normal speed
Score 5  → Faster
Score 10 → Faster
Score 15 → Faster
```

This makes the game progressively more challenging.

## 💾 High Score

The high score is stored using:

```javascript
localStorage.setItem("snakeHighScore", highScore);
```

The score can therefore remain available after refreshing the page.

## 🔧 Future Enhancements

The project can be extended with:

* 🔊 Sound effects
* 🎵 Background music
* 🌙 Dark/light themes
* 🎨 Different snake skins
* 🥇 Global leaderboard
* 👥 Multiplayer mode
* 🎯 Different difficulty levels
* ⏱️ Timed game mode
* 🍎 Different types of food
* 💰 Bonus points
* 🧱 Obstacles
* 📱 Improved touch controls
* 🌐 Online leaderboard using a backend
* 👤 User login and registration

## 🔐 Backend Version

A more advanced version can use:

```text
Frontend
   ↓
HTML + CSS + JavaScript
   ↓
REST API
   ↓
Node.js + Express
   ↓
MongoDB
```

This would allow the application to store:

* User accounts
* Player scores
* High scores
* Global rankings
* Game history

## 📸 Screenshots

Add screenshots of your game here:

```text
screenshots/
├── home.png
├── gameplay.png
└── game-over.png
```

Example:

```markdown
![Snake Game](screenshots/gameplay.png)
```

## 📋 Requirements

You only need:

* A modern web browser
* Basic computer/mobile device

No additional libraries or frameworks are required.

## 👨‍💻 Author

**Your Name**

## 📄 License

This project is created for **educational and personal project purposes**.

---

⭐ If you like this project, consider giving it a star on GitHub!
