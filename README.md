# Virtual Orthodox Prayer Rope

This project is a simple web‑based prayer‑rope tool inspired by the traditional **chotki** used by Eastern Orthodox Christians.  A chotki is a string of knots with a cross and tassel, traditionally used to count repetitions of the Jesus Prayer and other short invocations.  The knots are separated into sets (often ten) and help the user keep track of prayers without having to count mentally.

## Features

- Choose between **33**, **50** or **100** knots (common chotki sizes).
- Increment the counter by clicking the **Move to next knot** button.
- Visual indicator shows which knots have been completed.
- Display of the current count vs. the total number of knots.
- **Reset** button to start over at any time.

This is meant to be a minimal prototype; you can extend it by adding different prayers, vibration/haptic feedback, or persistent counts as in other digital prayer‑bead apps.

## Getting started

### 1. Clone or download the repository

```
git clone https://github.com/your‑username/prayer‑rope.git
cd prayer‑rope
```

Alternatively, click the **Use this template** button on GitHub to start a new repository based on this project.

### 2. Run locally

Open `index.html` in a modern browser.  No server is required – all functionality runs client‑side.

### 3. Deploy to GitHub Pages

1. Create a new repository on GitHub named, for example, `prayer‑rope`.
2. Add the files (`index.html`, `style.css`, `script.js`, `README.md`) to the root of the repository, commit and push to the `main` branch.
3. In the repository on GitHub, go to **Settings** → **Pages**.
4. Under **Source**, choose the **main** branch and the **root** (or `/docs` if you place the files there), then click **Save**.
5. GitHub will build your site and provide a URL like `https://your‑username.github.io/prayer‑rope/`.  Visit this URL to use your virtual prayer rope.

### 4. Customization ideas

- **Styling**: Modify `style.css` to change colours or layout.  Traditional chotki are made of black wool and often feature a cross and tassel; you could include images or icons to reflect this symbolism.
- **Prayers**: Display different prayers or allow user‑selected text.  The Jesus Prayer ("Lord Jesus Christ, Son of God, have mercy on me, a sinner") is commonly used.
- **Persistence**: Use `localStorage` to save the current count or history across page reloads.
- **Haptic/audio feedback**: On mobile devices, add vibration or sounds at certain counts, similar to other digital prayer counters.
- **Accessibility**: Add keyboard shortcuts (e.g., space bar to increment) and ensure appropriate ARIA roles.

## License

This project is provided under the MIT License.  Feel free to modify and share as needed.
