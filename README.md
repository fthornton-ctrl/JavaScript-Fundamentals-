# JavaScript Milestone 3: Accessible Form Validation

## Project files
- `index.html` — page layout and accessible contact form.
- `styles.css` — responsive styles, visible keyboard focus, and validation states.
- `script.js` — DOM interactions, client-side validation, and the API request.

## Included assignment requirements
- Four required form fields: name, email, topic, and message. Each has a connected label.
- Submit handling uses `event.preventDefault()`.
- Required-field and email-format errors are rendered beside fields in the DOM.
- Field errors clear as users correct their entries.
- The form provides a success message and does not send/store submitted data.
- Bonus API button uses `fetch()`, checks `response.ok`, handles errors with `catch`, and displays the returned fact in the DOM.
- Existing page interactions (study tip, show/hide details, personalization, and add/remove skills) remain available.

## Run and submit
Open `index.html` in a browser. The API bonus requires an internet connection and may be affected by the public API's availability or browser CORS policy.

For GitHub Pages, upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root, then enable Pages from the `main` branch and `/(root)`.
