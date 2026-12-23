# 💓 Fingertip Pulse

**Turn your phone camera into a pulse detector.** Put your fingertip on the camera, hold still, and watch your heartbeat appear as a live wave on screen.

> ⚠️ A fun experiment, **not a medical device**. Never use it for health decisions.

---

## 🚀 Try it now (no install)

Open the link on your phone, tap **Start** and allow the camera.

| Version | What you get | Open |
|---|---|---|
| **v1: Simple** | Big BPM number and one pulse graph. Easy to follow. | 👉 **[WEB_LINK_V1]** |
| **v2: Dashboard** | Live BPM, pulse wave, red/green/blue graphs, flash status, signal strength | 👉 **[WEB_LINK_V2]** |

### 📱 Prefer an app? (Android)
Download the APK from the [**Releases page**](https://github.com/myself-Vishwas/fingertip-pulse/releases):

- `fingertip-pulse.apk` is v1
- `fingertip-pulse-v2.apk` is v2

Tap the file to install and allow **"Install unknown apps"** if Android asks. The app works **offline** and asks only for camera permission.

---

## 🎮 How to have fun with it

1. **Rest first.** Sit quietly for a few minutes.
2. **Cover the back camera and flash gently** with your fingertip. Don't press hard, because pressure squeezes the blood out and kills the signal.
3. **Rest your hand on a table** and stay still for 20–30 seconds.
4. **Then try these:**
   - 🏃 Do 20 jumping jacks, measure again, and watch the number climb.
   - 🧘 Take 10 slow breaths, measure again, and watch it drop.
   - 🤝 Challenge a friend: **guess your BPM, then measure**.
   - ⏱️ Count your pulse at your wrist for 60 seconds and compare with the app.

---

## 🧠 How it works

Every heartbeat pushes a little more blood into your fingertip. **More blood absorbs more light**, so the camera sees your finger get very slightly darker, then brighter again. The change is invisible to your eyes, but the numbers show it.

```
Camera frame -> one number -> wave over time -> find the rhythm -> BPM
```

| Step | What happens | In simple words |
|---|---|---|
| 1. Light up | The flash shines through your fingertip | Makes the pulse easier to see |
| 2. Shrink and average | Each frame shrinks to 40x40 pixels, then all the red values are averaged | Every picture becomes **one number** |
| 3. Collect | About 30 numbers per second build a wave | Your heartbeat appears as ups and downs |
| 4. Clean | Slow drift from pressure or lighting is removed | Keeps only the quick wiggles |
| 5. Find the beat | Try every heart rate from 42 to 210 BPM and keep the best match | Like tapping along to a song at many speeds |
| 6. Quality check | If nothing matches well, show "weak" | Better no answer than a wrong one |

### 🎵 The "tap along" idea

Imagine the brightness wave goes up every 4 seconds. If you tap every 4 seconds, every tap lands on a bright moment, so the score is high. If you tap at another speed, your taps hit a mix of bright and dark moments and cancel out.

| Tap every... | Score |
|---|---|
| 4 seconds | **3** (best) |
| 2 seconds | 1 |
| 3 seconds | -1 |

The app does this for **169 different speeds**, and the winner is your heart rate. If the beat repeats every 0.8 seconds, then 60 ÷ 0.8 = **75 BPM**.

### 🖐️ Is a finger on the camera?

A fingertip lit by the flash looks very red. The app only collects data when **red is above 60 and at least 1.5 times green**. If you lift your finger, it clears the data and asks you to cover the lens again.

### 🔬 The science behind it

The idea is called **photoplethysmography (PPG)**. Researchers showed years ago that a phone camera and flash can estimate heart rate from a fingertip, for example in *Scully et al., "Physiological Parameter Monitoring from Optical Recordings with a Mobile Phone" (IEEE TBME, 2012)*. This project is a student version of that idea, written from scratch.

---

## 🛠️ Troubleshooting

| What you see | What to try |
|---|---|
| "Signal too weak" | Press more lightly, stay still, and try a different light |
| Good samples stays at 0 | Cover the **correct** rear lens, since some phones have several |
| Red graph stuck at the top | Too bright: move your finger slightly or turn off the flash |
| Flash not available | Face a bright lamp instead (iPhone browsers often can't control the flash) |
| Graphs jumping wildly | Your hand is moving: rest it on a table |
| Camera won't open | Allow camera permission, and use the HTTPS link |

Stop if your phone gets warm, as the flash can heat the camera area.

---

## ✅ Honest accuracy note

The method is real, but **this app has not been checked against medical equipment**. Phone cameras differ a lot, so results vary by phone. Compare with a manual count before trusting any number.

| Trial | Counted by hand | App |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |

*(Fill this in with your own tests.)*

---

## 📂 What's inside

```
fingertip-pulse/
├── index.html      # the whole app: camera, signal processing, dashboard
├── android/        # source of the Android wrapper (a WebView that loads the page)
└── README.md
```

The Android app is a thin shell that shows the same web page stored inside the APK. That's why it works offline.

## 💻 Run it yourself

1. Download or clone this repo.
2. Host `index.html` on any **HTTPS** site (GitHub Pages, Netlify and so on). Browsers only allow camera access on secure pages.
3. Open it on a phone.

## 🗺️ Ideas for next time

- CSV download of the readings
- Face mode, reading the pulse from a face on camera
- Breathing rate estimate
- Heart rate graph over time

## 🙌 Credits

Built with help from **Claude (AI)**. Idea inspired by the *Internet Heart Rate Monitor* project guide. Research background: Scully et al., 2012.

---

⭐ If you tried it, star the repo and tell me your BPM!
