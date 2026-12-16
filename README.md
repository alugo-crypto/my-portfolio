# my-portfolio

Angie's personal portfolio featuring landscaping work and learning web development.

[Visit my live portfolio](https://alugo-crypto.github.io/my-portfolio/)

## Design decisions

- **Similarity.** I used the same green and cream palette, card borders, and navigation styles across all three pages so visitors can recognize related elements.
- **Proximity.** I grouped each project’s heading, description, and related links or buttons in the same card so visitors can tell which information belongs together.

I use Lora for headings and Source Sans 3 for body text across the portfolio.

## Responsive testing

I checked Home, Projects / Work, and About / Contact in Chrome DevTools at 320 px and 1200 px. The cards stack at the mobile width and display side by side where there is room at the desktop width.

## Accessibility and keyboard testing

- My initial WAVE check showed 0 errors and 0 contrast errors on all three pages. Home had one redundant-link alert. I kept the in-content links because they give readers a direct path from the related text.
- I added visible labels to the contact form and linked each field to its error message so assistive technology can identify the feedback.
- I tested the Projects details button with the keyboard and confirmed it can show and hide the details.
- I tested the contact form with empty and completed fields. It showed an error for each empty required field and confirmed when my completed entries passed validation.

- I gave the contact form fields a visible border and kept each error message next to its field. Error messages use text as well as a border color.

## File organization

- The three portfolio HTML pages are at the root so their GitHub Pages URLs are easy to find.
- `css/styles.css` contains shared styling and responsive breakpoints at 760 px and 420 px.
- `js/portfolio.js` handles project details and contact form validation.
