# Website fix instructions

For: a web artist or an AI coding tool (Codex, Claude, Antigravity).

## How to work
1. Read the whole project first. List every page.
2. Do all 20 rules on every page. Keep the existing design unless a rule needs a change.
3. Never invent facts (phone, email, address, names, prices). If one is missing, ask the owner.
4. Ask before deleting a page, section or menu item.
5. At the end, report each rule as **Fixed**, **Already OK**, **Not applicable** or **Needs owner**.

## Layout and mobile
**1. Remove horizontal scrolling.** Find the element that is too wide and fix it. Do not just hide it with `overflow-x: hidden`.
Check: no sideways scroll at 320, 375, 768 and 1440 px.

**3. Add a mobile menu.** A button that opens and closes the navigation. It closes after a link is tapped or Esc is pressed, and has `aria-label` and `aria-expanded`.
Check: every page can be reached on a phone.

**16. Fix mobile overflow.** Text, images, tables, videos and forms stay inside the screen. Let wide tables scroll inside their own box.
Check: nothing is cut off or overlapping at 320 px.

**20. Make every page mobile optimized.** Include the viewport meta tag, readable text (16 px body) and tap targets of at least 44 px.
Check: test every page, not only the home page.

## Links and buttons
**2. Find broken links.** Check internal links, external links, `#section` links, images and files. Replace with the correct address, or ask.
Check: no 404s and no empty `href="#"`.

**7. Add footer links.** Home, main pages, contact, and privacy or terms only if those pages exist.

**11. Fix broken buttons.** Every button does what its label says.
Check: click each one on desktop and phone.

**15. Remove unused navigation.** Remove menu items that lead nowhere or to empty pages (ask first).

**17. Make the logo clickable.** It goes to the home page and has a text label.

**18. Make the phone number clickable.** `<a href="tel:+CountryCodeNumber">`

**19. Make the email clickable.** `<a href="mailto:name@example.com">`

## Page details
**4. Add a favicon.** SVG or PNG, plus a 180 px Apple touch icon. Use the site's logo.

**5. Fix page titles.** A unique, clear title on each page, about 60 characters or less. Format: `Page name | Site name`.

**6. Add meta descriptions.** A unique, true summary for each page, about 150 characters.

**8. Add a custom 404 page.** Same design as the site, a short message and a button to Home.
Check: open a wrong address on the live site.

**9. Fix the copyright year.** Show the current year automatically. Keep the first year if the site shows a range.

## Content and images
**10. Compress images.** Use WebP or AVIF at the displayed size, with no visible quality loss. Keep the originals. Add `alt`, `width` and `height`. Lazy-load images below the first screen.

**14. Remove placeholder text.** Search for "lorem ipsum", "your text here", "example.com", "TODO" and fake numbers. Ask the owner for real content.

## Forms
**12. Add success messages.** Show one only after the action really succeeds. Stop double sending while it is loading.

**13. Add error messages.** Say what went wrong and how to fix it, next to the field. Keep what the visitor typed.
Check: submit empty, wrong and correct input, and test with the network off.

## Final check
- Every page opened on phone and desktop width
- No console errors
- Report sent to the owner, with anything still needed
