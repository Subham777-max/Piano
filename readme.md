# 🎹 Virtual Piano

A simple virtual piano built using **HTML**, **CSS**, and **JavaScript**.  
You can play notes using your **keyboard** or by **clicking** the piano keys.

---

## 🚀 Features

- Play notes using keyboard keys  
- Clickable piano keys  
- Black and white keys with labels  
- Key press animation  
- Audio restarts instantly on repeated key presses  
- Beginner-friendly structure  

---

## 🎧 Keyboard → Piano Mapping

| Key | Note |
|-----|------|
| A | C |
| W | C# |
| S | D |
| E | D# |
| D | E |
| F | F |
| T | F# |
| G | G |
| Y | G# |
| H | A |
| U | A# |
| J | B |
| K | C (octave) |
| O | C# (octave) |
| L | D (octave) |
| P | D# (octave) |
| ; | E (octave) |

---

## 📁 Files

- **index.html** — piano layout  
- **styles.css** — key design + animations  
- **script.js** — keyboard detection, audio playback, animation  
- **MP3 files** — each file corresponds to a piano note  

---

## 🧠 How It Works

- Each key uses a `data-key` attribute matching a keyboard key  
- JavaScript listens for key presses and mouse clicks  
- The matching audio file is played  
- `audio.currentTime = 0` allows fast repeated notes  
- `.pressed` class adds the press animation  

---

## 📌 Possible Improvements

- More octaves  
- Show which note is playing  
- Add sustain pedal  
- Mobile-friendly touch controls  
- Web Audio API version for low latency  

---

## 📝 License

Free to use and modify for learning or personal projects.
