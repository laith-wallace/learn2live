# Open placeholders - for Jermaine to fill in

The site uses the new copy from `docs/Learn 2 Live Legacy website copy.docx`.
Every gap in that doc shows on the site as a yellow, dashed `[placeholder]`
(the `Tbc` component in `components/ui/Tbc.js`). Do not launch while any show.

Last updated: 2026-12-20, after the rebuild.

## 1. Contact details and company facts - one file

Set these in `lib/site.js`. Each one fills in on every page at once.

- `email` - shown in the footer, Book page, Privacy page and the form error message
- `phone` - footer and Book page
- `companyNumber` and `registeredAddress` - footer legal line and Privacy page
- `bookResponseTime` (shown as "two working days") and `partnerResponseTime` ("five working days")
- `schedulingUrl` - your Calendly or Acuity link. The "Book a call" button appears when this is set.
- `trailerVideoId` - now `moaDBwlF1r0`. Confirm this is the right Our Son trailer and that it has captions.
- Footer legal wording: confirm with your accountant.

## 2. Programme facts - `lib/programmes.js`

- The Full Framework: length (shown as "One term")
- Information pack PDFs for each programme
- Training: parents and carers evening price

## 3. Theatre

- Our Son: running time, number of actors, content guidance, the family's city or setting, venues and dates, the teacher resource pack PDF
- Our Son photos (Ashley Bloom Photography): confirm the photographer is happy with the credit line, and that every actor shown agreed to web use. Get written consent for anyone under 18.
- My Name Is Trudy-Ann: planned year or season; year and permission for the Colin Burton quote

## 4. About and Speaking

- Link to the BBC interview
- Awards, only ones with evidence: name, year, awarding body
- Speaking showreel video (1 to 2 minutes)
- Oasis Hope Hack: the year, and Oasis's OK to name it

## 5. Impact and case studies - `lib/case-studies.js`

- Each case study lists the facts still missing (ages, numbers, dates, photos, quotes with permission)
- Impact page: one or two evidenced examples from Jermaine's teaching career

## 6. Partner with us

- The proposal PDF
- Recalculate the "reach and depth" figures once prices are final
- One sentence on the priorities of each plan you approach

## 7. Booking terms, safeguarding, privacy

- Admin fee (shown as £150), travel radius and mileage rate, VAT answer
- Insurance amount, and the safeguarding policy PDF
- Funding routes schools use (pupil premium, PSHE, VRU): confirm before publishing
- Privacy: the "last updated" date, the names of your service providers, how long you keep records

## 8. Assets still to check

- Oasis logo: none supplied, so Oasis shows as a text wordmark
- Partner links in `lib/site.js` (`PARTNER_LOGOS`): check each web address
- Add Royal Borough of Greenwich to the logo strip only after written approval
- The share image (`app/opengraph-image.jpg`) now uses photo 209. Swap in a production still of Our Son later if you prefer.
- Photo credit "Becky Wood for SHiFT" is on every use of the SHiFT photos. Confirm SHiFT is happy with that wording.
