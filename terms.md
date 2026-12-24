# Terms: legal and trust rules

For a web artist or AI tool. Apply with instructions.md. This is a working checklist, not legal advice.
Never invent business facts, prices, reviews or licences. Ask the owner.
Report each rule as Fixed, Already OK, Not applicable or Needs owner.

## Policy pages (start from policy-templates.md)
1. **Privacy policy.** Describe what the site really collects, why, who receives it, how long it is kept, and how to delete it.
2. **Terms & conditions.** Services, payment, use rules, ownership, limits, governing law, contact.
3. **Refund policy.** Required if anything is sold: time limit, conditions, how to ask, when money returns.
4. **Cookie policy.** List every cookie or stored item: name, provider, purpose, lifetime.
5. **Cookie consent banner** (cookie-consent.js). Needed for non-essential cookies. Nothing non-essential runs before "Accept". "Reject" is as easy as "Accept". The choice can be changed later.

Link every policy page in the footer.

## Data and third parties
6. **No unnecessary data.** Remove every form field and tracker that has no real purpose.
7. **Check third-party SDKs.** List each script, embed, font and SDK with what it sends. Remove unused ones and check for known security problems.
16. **Children's data.** In India (DPDP) a child is anyone under 18, and verifiable parental consent is needed; these duties apply from 13 May 2027. Other countries use other ages. A "tick if you are 18" box is not parental consent. If possible, do not collect children's data.
17. **Unsubscribe link** in every marketing email. One click, no login.
19. **Data deletion request.** A form or email address on the privacy page. Verify the person, then delete and confirm.

## Honesty
8. **No dark patterns.** No pre-ticked boxes, fake urgency, guilt wording, hidden close buttons or hard cancellation.
9. **No hidden fees.** Show the full price, taxes and delivery before checkout.
10. **No fake reviews.** Only real reviews, with permission.
11. **No unsupported claims.** Remove "No. 1", "guaranteed", client counts and awards unless there is proof.

## Accessibility and business
12. **Alt text** on meaningful images; `alt=""` on decorative ones.
13. **Colour contrast:** at least 4.5:1 for normal text, 3:1 for large text and controls.
14. **Keyboard navigation:** everything works with Tab, Enter and Esc, with a visible focus outline and a "Skip to content" link. Moving content lasting over 5 seconds needs a pause button (`<button data-anim-pause>`).
15. **Business details:** real name, address, email, phone, and registration or GST number if any.
18. **Licences:** use only fonts, images, video, music and icons you have rights to. Keep a list with the source and licence.

## WCAG 2.2 checks
- Keyboard focus is not hidden behind sticky headers, footers or the cookie banner.
- Anything done by dragging or swiping also works with a tap or button.
- Tap targets are at least 24 × 24 CSS px (this add-on aims for 44).
- Do not ask for the same information twice in one process.
- Login allows paste and password managers; no memory or puzzle test without another way.
- Help or contact is in the same place on every page.

Source: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
