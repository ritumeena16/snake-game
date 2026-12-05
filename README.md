# 🐍 Swanke — Snake Arcade Game (PWA)

**Swanke** is a responsive, mobile-friendly Snake Arcade Game built using **HTML5, CSS3, and Vanilla JavaScript**. Designed as a **Progressive Web App (PWA)**, it supports both desktop keyboard controls and mobile touch swipe gestures, complete with sound effects and game controls, and can be installed directly onto your phone's home screen for offline gameplay.

---

## ✨ Features

* **Responsive Grid Layout:** Dynamically calculates grid rows and columns based on screen dimensions (`100dvh`) to fit mobile, tablet, and desktop screens.
* **Dual Controls:**
  * **Desktop:** Smooth Arrow Key navigation (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`) with reverse-direction protection.
  * **Mobile:** Custom touch-swipe gesture detection (`touchstart` & `touchend`) with accidental-tap threshold filtering.
* **Sound Effects & Audio Toggle:** Plays sound effects when eating food (`eat.mp3`) and on game over (`game-over.mp3`), with a quick **Mute / Unmute** button in the top bar.
* **Pause & Resume Gameplay:** Lets players pause and resume the game anytime without losing progress.
* **Self-Collision & Dynamic Speed:** Detects collisions with both the walls and the snake's own body, while gradually increasing movement speed as your score grows.
* **Progressive Web App (PWA):**
  * Installable on Android and iOS devices via `manifest.json`.
  * **Offline Support:** Powered by a Service Worker (`sw.js`) that caches game assets for uninterrupted offline play.
* **Persistent High Score:** Automatically saves and updates your highest score using browser `localStorage`.
* **Live Game Timer & Scoreboard:** Tracks real-time survival duration (`MM - SS`) and current score.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure, Remix Icon CDN, and PWA manifest linking.
* **CSS3:** CSS Grid, CSS Custom Properties (variables), dynamic viewport units (`dvh`), and `touch-action` optimization.
* **JavaScript (ES6+):** DOM manipulation, `setInterval` game loop, `localStorage`, Touch Events API, `Audio` API, and Service Workers.

---

## 📂 Project Structure

```text
snake-game/
├── index.html      # Main game layout, scoreboard, controls, and modals
├── style.css       # Responsive styling, grid setup, and mobile touch rules
├── script.js       # Core snake movement, collision, sound, pause/mute, and swipe logic
├── manifest.json   # PWA configuration for standalone app installation
├── sw.js           # Service Worker for caching and offline gameplay
├── icon.png        # App icon (512x512)
├── eat.mp3         # Sound effect for eating food
├── game-over.mp3   # Sound effect for game over
└── README.md       # Project documentation
```

---

## 🎮 How to Play

1. Click **Start Game** on the welcome modal.
2. **On Desktop:** Use the **Arrow Keys** to steer the snake.
3. **On Mobile:** **Swipe** up, down, left, or right anywhere on the game board.
4. Use the top-right buttons to **Mute/Unmute** sound or **Pause/Resume** the game anytime.
5. Eat the red food blocks to grow longer, increase speed, and earn **+10 points** per food item.
6. Avoid hitting the outer walls or your own body—if you crash, click **Restart Game** to play again.

---

## 📲 How to Install as a Mobile App

1. Open the live GitHub Pages link in **Google Chrome** (Android) or **Safari** (iOS).
2. Tap the browser menu (**⋮** on Chrome or **Share** icon on Safari).
3. Select **"Install App"** or **"Add to Home Screen"**.
4. Launch the game directly from your home screen in full-screen standalone mode!
