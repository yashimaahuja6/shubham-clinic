# Clinic website

Open `index.html` in a browser. No installation or build step is needed.

| To change | Edit |
|---|---|
| Name, address, phone, timings, figures, services, reviews, questions, sample slots | `js/config.js` |
| Colours and fonts | top of `css/styles.css` |
| Page headings, wording and browser-tab titles (these repeat the clinic name) | the `.html` files |
| Pictures | `photos/`, and the `image` lines in `js/config.js` |

## Booking
"Book" buttons open a choice of phone call or WhatsApp. The earlier demo form is
kept in `booking-later/` for when online booking is added.

## Google reviews
The rating, review count and topics are in the `google` part of `js/config.js`.
They do not update by themselves. To show full reviews, add them to `reviews`.

## Before going live
- Check the four figures, the services and the answers in `js/config.js`.
- Confirm the phone number is on WhatsApp.
- Remove the `noindex` line from each `.html` file.
- Save the Unsplash stock photos in `photos/`, or use your own.

## Notes on the design
- Earlier designs and unused files stay on the original computer and are not uploaded (see `.gitignore`).
- Fonts (Cormorant Garamond and DM Sans) load from Google Fonts.
- Clinic photos are in `photos/`. To swap one, save the new photo under the same file name.
