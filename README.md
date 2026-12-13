# Jannel Pondoyo — Portfolio

A responsive personal portfolio for Jannel Pondoyo, a BSIT Major in Business Analytics student at Davao Oriental State University. Built with plain HTML, CSS, and vanilla JavaScript so it can be hosted on GitHub Pages without a build step.

## Features

- Dark-first design with a switchable light theme saved in `localStorage`
- Theme preference follows the visitor's device on first visit
- Responsive layout and mobile navigation
- Typing role animation, scroll reveals, animated skill bars, and polished card hover effects
- Projects section with a live Wave Culture Figma prototype preview, real portfolio and faculty sign-in screenshots, and a WaveConnect beach photo
- Lesson gallery featuring personal Amihan photos, replaceable photo slots, SVG fallbacks, and an accessible lightbox
- Accessible labels, keyboard focus states, and reduced-motion support
- Contact prompts that automatically slide between system-project discussions and surf/skim lesson inquiries, pause on hover or focus, and respect reduced-motion preferences
- One accessible contact form that switches between messages and lesson/tour appointment requests
- Surf & Skim side-service highlight strip, service-specific booking links, floating booking button, and request summary
- Languages & Technologies cards grouped by type with editable proficiency labels
- Editable lesson details, availability, education history, social links, and skill levels
- Static form validates the selected inquiry, shows a summary, and prepares a pre-filled email draft; no server or backend required

## Run locally

No dependencies or build tools are required. Open `index.html` in a browser, or serve this folder with a local static server (for example, VS Code's Live Server extension).

## Publish with GitHub Pages

1. Sign in to [GitHub](https://github.com) and create a new repository. For a personal site, name it `yourusername.github.io`; for a project site, choose any repository name.
2. In this folder, initialize Git and make the first commit:

   ```bash
   git init
   git add index.html css/style.css js/script.js assets README.md
   git commit -m "Create personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repository.git
   git push -u origin main
   ```

   Replace `yourusername` and `your-repository` with your GitHub details. If Git is already initialized, skip `git init`.
3. On GitHub, open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for the Pages deployment to finish. Your site will be available at `https://yourusername.github.io/your-repository/` (or `https://yourusername.github.io/` for the special personal-site repository).
7. Replace the **Live demo link placeholder** below with your published URL.

**Live demo:** [Add your GitHub Pages URL here](https://yourusername.github.io/your-repository/)

## Customize

- The hero portrait is `assets/profile.png`. Replace it with your preferred photo and update the image path in `index.html` if you use a different file name.
- Update the clearly marked `EDIT HERE` placeholders in `index.html` with your lesson details, spoken languages, and current learning items.
- In the **Languages & Technologies** section of `index.html`, edit the cards to add or remove a language/tool, change each proficiency label, and update the short usage description. The spoken-language list is marked `EDIT HERE` in the About section.
- The Projects section is between Languages & Technologies and Lessons. The Wave Culture card embeds the Figma prototype at its supplied starting screen; its button opens the prototype directly. The portfolio card links to the GitHub repository, the Faculty Evaluation System card uses a sign-in screenshot, and the WaveConnect card uses a local beach photo. Update project descriptions, tags, links, and `data-category` values in `index.html`; the All / Web / Design / Data filters use those category values.
- Technology cards use inline SVG logos in one horizontal carousel. Each card is vertically arranged, and the row supports touch, trackpad, or keyboard scrolling. Add or edit the cards in `index.html`; carousel styling is in `css/style.css`.
- Project visuals are `assets/portfolio-preview.png`, `assets/faculty-evaluation-preview.png`, and `assets/amihan-view.jpg`. The faculty card uses the sign-in screenshot rather than dashboard screenshots so no real evaluation results or personal data are exposed.
- Change the type scale and theme colors in the CSS variables at the top of `css/style.css`. The current body size is `0.9375rem` (15px); the `--type-*` variables control body, heading, button, navigation, and form sizes. Section spacing is controlled by `.section-space`. The `:root` block holds the dark palette; `html[data-theme="light"]` holds the light palette. Keep light-mode text and controls on the darker blue accent for contrast.
- In the Surf & Skim Lessons section of `index.html`, edit the service durations, location, available days, preferred time slots, and included items. It currently lists Amihan, Dahican Beach; Friday–Sunday; and preferred morning times from 6:00–10:00 AM, subject to tide, weather, and confirmation. Prices are intentionally not shown. The booking date accepts today or a future date; weather and tide still affect confirmation.
- The lesson gallery uses your local photos: `assets/amihan-tour.jpg`, `assets/amihan-view.jpg`, `assets/surfing-amihan.jpg`, and `assets/skimboarding-amihan.jpg`. Replace any of those files and update its image `alt` text or caption in `index.html` when needed. Each image also has an SVG fallback in `assets/lesson-gallery-*.svg`; click a photo to open the accessible lightbox.
- The single form in the Contact section switches between **Send a message** and **Book a lesson / tour**. Shared name, email, and optional phone values remain when switching. Booking calls from the navbar, hero, service chips, service cards, and floating button switch to booking mode; service cards and chips also pre-select the chosen service. Edit the service choices in the `booking-service` dropdown and edit available time choices in the `booking-time` dropdown in `index.html`.
- On submit, the form validates only the selected mode, attempts to open a prefilled `mailto:` message to `jannelpondoyo09@gmail.com`, and displays a summary with **Open email draft**, **Edit**, and **Copy details** actions if the email app does not open. The message-mode button is labeled **Submit Email**; booking mode uses **Request Appointment**. The static site does not send or store information. The visitor must press **Send** in their email app, and bookings are not confirmed until you reply. To change the recipient, edit `formEmail` in `js/script.js` and the visible email link in `index.html`.
- The floating **Book a Lesson** button appears after the hero. Its small `−` control minimizes it to a compact `+` button; the behavior and scroll threshold are in `js/script.js`, and its positioning/colors are in `css/style.css`.
- Names are trimmed and auto-capitalized, then combined with the optional suffix in the email. The booking subject is generated from the service and full name; message subjects use the subject entered by the visitor. Update the shared validation and email composition in `js/script.js` if you change the form.
- The Messenger button currently links to the same Facebook profile as your Facebook social link. Update both Facebook URLs in `index.html` if your profile changes. Instagram links point to `https://www.instagram.com/jannelpondoyo/`.
- To use Formspree or EmailJS instead of email drafts, create a form/provider account, configure its endpoint or public integration settings, and replace the `mailto:` draft creation in the unified form submit handler in `js/script.js` with the provider's submission call. Keep the success summary and validation behavior. Never commit private keys or secrets to this public repository.
- Change skill names and proficiency levels in the Skills section in `index.html`.
- The GitHub link is set to `https://github.com/jannelpondoyo09-sys`, Facebook to `https://www.facebook.com/NotJuiceworld`, and Instagram to `https://www.instagram.com/jannelpondoyo/`. Update these URLs in the Contact and Footer sections if they change.
- Adjust both palettes using the side-by-side dark and light CSS variable blocks at the top of `css/style.css`. The light palette uses dark blue for readable text, links, focus states, and buttons; cyan is reserved for decorative glows.
- Your current education status is shown in the hero; edit that short line in `index.html`. Keep the detailed school timeline in the Education section.

## Screenshot tips

1. Check desktop layouts at 1920 × 1080 and 1366 × 900; capture the hero, About, and Lessons sections separately so the text and cards are clear.
2. Check a tablet viewport around 768 × 1024, then a phone around 390 × 844. Confirm the hamburger menu and stacked cards/forms fit without horizontal scrolling.
3. Capture both dark and light themes at each size. Switch themes with the sun/moon control and allow the page to settle before capturing.
4. Hide browser developer panels and bookmarks, use a consistent zoom level, and avoid capturing the page loader or a partially opened menu unless you are showcasing those interactions.
5. Save optimized PNG or WebP images in `assets/` if you want to add screenshots to the repository later.
