# Rukayat & Maaruf — Wedding Invitation

A mobile-first, single-page wedding invitation built with plain HTML, CSS, and JavaScript. It is suitable for GitHub Pages and needs no build step.

## Preview locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Personalise the invitation

Edit `config.js` to set the celebration contact's WhatsApp number, RSVP cutoff, gift account details, and hashtag. Use international digits only for `celebrationContactWhatsApp` (for example, `2348012345678`). Account numbers and account names are intentionally blank until the family supplies them. The included hotel suggestions and gift ideas can be edited in the same file.

The invitation card specifies the wedding Fatiha at 9:00 AM on 26 December 2026, at Ansar-ud-Deen Society, Kubwa Branch, Plot 79 Gbazango North Layout, along Arab Road by Mango Tree, Kubwa, Abuja. It says the reception follows immediately at Blossom Forth Event Centre, 10 Reggy Emmanuel, Kubwa Estate, opposite the VIO office. It does not specify the reception end time, hotel/gift recommendations, a dress code, celebration contact, or payment information. The hotel and gift ideas added to the page are suggestions, not details from the invitation.

## Publish on GitHub Pages

1. Create a GitHub repository and add these files at its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. GitHub will provide a `https://<username>.github.io/<repository>/` address. A custom domain can be connected in the same Pages settings.

## Payment integration

This is a static GitHub Pages site, so it cannot safely create OPay payments or handle payment webhooks by itself. No OPay credentials belong in `config.js` or any other frontend file. To enable checkout, deploy a small backend (for example, a serverless function) on a platform that supports server-side environment variables and webhooks, then connect its public checkout endpoint to the page. Required secrets depend on the OPay merchant product and region; obtain them from the merchant dashboard and keep them only in the backend environment. Until then, the site displays the family-contact fallback.

## Notes

- Countdown and event calendar download are included.
- RSVP opens a pre-filled WhatsApp message after `celebrationContactWhatsApp` is set.
- Three Kubwa hotel suggestions link to Google Maps search results. Confirm details and availability with each property.
- The gift registry contains six suggested home gifts. Every gift and the optional cash gesture open the account-details modal.
- Configure `giftAccounts` with an OPay entry and any additional bank accounts. Copy buttons enable when both account name and number are present. On phones, the OPay button opens the official app listing for the device's store; guests can open the app from there and transfer using the copied details.
- Dark mode preference is remembered in the browser.
- Google Fonts and the Open Graph preview image use external URLs; replace the preview image URL with a couple portrait when one is available.
- No environment variables are required for the static site.

Hotel suggestions were taken from current local Kubwa listings: [Hotels.ng Kubwa listings](https://hotels.ng/hotels-in-abuja/kubwa-/best) and [BookNow Kubwa directory](https://booknow.ng/hotels-in-abuja/kubwa). OPay app links point to its [Google Play listing](https://play.google.com/store/apps/details?id=team.opay.pay) and [Apple App Store listing](https://apps.apple.com/ng/app/opay-beyond-banking/id1463776084).
