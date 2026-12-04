# Museum Gallery

A simple, responsive museum-style image gallery with a click-to-open lightbox. Built with HTML, CSS, and vanilla JavaScript.

![Museum Gallery preview](./screenshot.png)

## Features

- Displays three gallery images: Stonehenge, a stormy landscape, and a tree-lined scene.
- Opens a larger image in a full-screen lightbox when a thumbnail is clicked.
- Closes the lightbox using the close button or by clicking the lightbox backdrop.
- Uses a flexible layout that wraps on smaller screens.
- Adds a subtle zoom effect when hovering over gallery images.

## Built with

- HTML
- CSS
- JavaScript

## Project files

```text
museum-gallery/
├── index.html
├── styles.css
├── script.js
├── screenshot.png
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open `index.html` in your browser.


## Images

The gallery thumbnails are currently loaded from freeCodeCamp's curriculum image URLs in `index.html`. The JavaScript removes `-thumbnail` from each image URL to load the larger version in the lightbox.
