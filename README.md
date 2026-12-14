# Carenest Home Healthcare – website front end

React + Vite front end for the 8-page Carenest site described in the Weft proposal.

## Run

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Carenest |
| `/services` | Services |
| `/services/:slug` | Service detail (one per service) |
| `/how-it-works` | How it works, with the WhatsApp assistant preview |
| `/care-plans` | Care plans and offers |
| `/resources`, `/resources/:slug` | Resources and articles |
| `/contact` | Contact and enquiry form |
| `/admin` | Team lead list (preview, sample data) |

## Where things live

- `src/data/site.js` – phone, WhatsApp number, email, address, service areas
- `src/data/services.js` – the eight services and their page content
- `src/data/content.js` – steps, FAQs, plans, offers, testimonials, articles
- `src/lib/leads.js` – lead storage (localStorage for now; replace with the API)
- `src/styles/base.css` – design tokens (colour, type, spacing) and shared components

## Before launch

All copy, contact details, testimonials, team profiles, offers and photographs are
placeholders and must be replaced with content approved by Carenest. The enquiry
form and lead list are not yet connected to a backend, Google Sheet or Wati.
