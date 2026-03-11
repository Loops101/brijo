# Bridget's Birthday Microsite 🎉

A beautiful, interactive birthday surprise microsite built with HTML, CSS (Vanilla), and Vanilla JavaScript. Designed with a premium Glassmorphism aesthetic featuring a dynamic warm Beige, Gold, and Magenta color palette.

## 🌟 Features

*   **Responsive Glassmorphism UI**: Beautiful frosted-glass cards that scale perfectly across mobile and desktop.
*   **Staggered Entrance Animations**: Elements gracefully cascade into view upon revealing the surprise.
*   **Interactive "Surprise" Button**: A beautifully styled call-to-action that unlocks the main content.
*   **Synchronous Audio Streaming**: Native HTML5 audio integration that streams background music (`.m3u8` format) the moment the user interacts with the surprise button, bypassing restrictive browser autoplay policies.
*   **Festive Animations**: Includes a synchronized confetti burst upon opening the surprise, along with continuously floating decorative mylar balloons.
*   **Action Buttons**: Built-in links to download a present (PDF) and a one-click WhatsApp message to send thanks.

## 🎨 Color Palette

The project utilizes a custom CSS variables palette focused on warmth and elegance:
*   **Primary**: Warm Beige tones (`--beige-light`, `--beige-mid`, `--beige-dark`).
*   **Accents**: Rich Gold (`--gold`, `--yellow-mid`) and vibrant Teal (`--teal-dark`) for specific buttons and highlights.
*   **Glows**: Ethereal Magenta/Purple (`--magenta-light`) used exclusively for shadows and floating particle effects.

## 🚀 How to Run

Because this project uses vanilla web technologies, there is no build step required!

1.  Clone or download this repository.
2.  Open the `index.html` file directly in your preferred web browser.

*Note: For the best experience, click the "Open Your Birthday Surprise" button to ensure the background music streams correctly.*

## 📁 File Structure

*   `index.html`: The core markup and structure of the site.
*   `style.css`: All styling, CSS variables, and layout rules (includes the Glassmorphism and animation logic).
*   `script.js`: Handles the button interactions, audio playback logic, and the confetti trigger.
*   `images/`: Directory containing the avatar and gift placeholder images.
*   `gift/`: Directory meant to store the downloadable gift file.

## 🛠️ Built With

*   HTML5
*   CSS3
*   Vanilla JavaScript
*   [Bootstrap 5](https://getbootstrap.com/) (Used strictly for basic grid layout)
*   [Google Fonts](https://fonts.google.com/) (Pacifico & MonteCarlo for headings, Quicksand for body)
*   [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) (Via CDN)
