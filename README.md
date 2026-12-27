# Palvasha Madireddy — Portfolio

A responsive personal portfolio website built with HTML, CSS, and JavaScript.

## Live Demo
**https://madiredypalvasha-06.github.io/week1-html-portfolio/**

## How to Open (from GitHub)
1. Open the repository: https://github.com/madiredypalvasha-06/week1-html-portfolio
2. Click the live demo link above, **or** in the repo open **Deployments** → **github-pages** → click the site URL.
3. The portfolio opens in your browser (no setup required).

## How to Run Locally
### Option A — Download
1. On GitHub, click **Code** → **Download ZIP**.
2. Extract the ZIP.
3. Double-click `index.html` (or open it in Chrome/Edge/Firefox/Safari).

### Option B — Clone
```bash
git clone https://github.com/madiredypalvasha-06/week1-html-portfolio.git
cd week1-html-portfolio
```
Then open `index.html` in your browser.

## How to Use the Portfolio
- Use the top navigation to jump to **About**, **Skills**, **Projects**, or **Contact**.
- Click the **theme button** (Light/Dark) in the header to switch color mode; your choice is saved.
- Scroll down and use the **back-to-top** button to return to the top.
- In **Projects**, click **View on GitHub** to open a project.
- In **Contact**, fill in your name, email, and message. The form checks for an empty/invalid email before opening your email app with the message pre-filled.

## Project Structure
```text
.
├── index.html                  # HTML structure (semantic sections + contact form)
├── style.css                   # Styles, Flexbox/Grid layout, responsive media queries
├── script.js                   # Dark/light mode, form validation, back-to-top
├── portrait.svg                # Hero image
├── workspace.svg               # About section image
├── project-trustguard.svg      # Project card image
├── project-segmentation.svg    # Project card image
├── project-exam.svg            # Project card image
└── screenshots/                # Desktop/mobile/feature screenshots
```

## Features
- Semantic HTML5 layout (header, nav, section, article, form, footer)
- Responsive design for laptop and phone (CSS Grid/Flexbox + media queries)
- Dark/light mode toggle with `localStorage`
- Contact form validation (clear error for empty/invalid email)
- Back-to-top button that appears on scroll

## Built With
- HTML5
- CSS3 (Google Fonts, Flexbox, Grid)
- JavaScript (DOM events)

## Author
**Palvasha Madireddy**  
GitHub: https://github.com/madiredypalvasha-06  
Email: madireddypalvasha@gmail.com
