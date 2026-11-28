# Rukayat & Maaruf Wedding Invitation

A mobile-first, single-page wedding invitation built with plain HTML, CSS, and JavaScript. It is suitable for GitHub Pages and needs no build step.

## Preview locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Notes

- Countdown and event calendar download are included.
- RSVP opens a pre-filled WhatsApp message after `celebrationContactWhatsApp` is set.
- Three Kubwa hotel suggestions link to Google Maps search results. Confirm details and availability with each property.
- The gift registry contains six suggested home gifts. Every gift and the optional cash gesture open the account-details modal.
- Configure `giftAccounts` with an OPay entry and any additional bank accounts. Copy buttons enable when both account name and number are present. On phones, the OPay button opens the official app listing for the device's store; guests can open the app from there and transfer using the copied details.
- Dark mode preference is remembered in the browser.
- Google Fonts and the Open Graph preview image use external URLs; replace the preview image URL with a couple portrait when one is available.
- No environment variables are required for the static site.

OPay app links point to its [Google Play listing](https://play.google.com/store/apps/details?id=team.opay.pay) and [Apple App Store listing](https://apps.apple.com/ng/app/opay-beyond-banking/id1463776084).
