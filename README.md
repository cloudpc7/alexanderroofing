# Alexander Roofing

The website for Alexander Roofing in Hemet, CA. Built with React, Vite, Tailwind CSS, Redux Toolkit and react-spring.

| Command | What it does |
| --- | --- |
| `npm install` | Installs everything. Run it once |
| `npm run dev` | Runs the site at <http://localhost:5173> while you work on it |
| `npm run build` | Writes the finished site to `dist` |
| `npm run preview` | Shows the finished site, the way a host would |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code for mistakes |
| `npm run images` | Makes small, fast versions of new photos, the picture that shows with a shared link, and the icons |

| What | Where |
| --- | --- |
| Pages and their sections | [docs/sitemap.md](docs/sitemap.md) |
| Phone number, email, license, rating and other facts | [src/constants/business.js](src/constants/business.js) |
| Words of the home page | [src/constants/home.js](src/constants/home.js) |
| Words of the services page, and the services on the home page | [src/constants/services.js](src/constants/services.js) |
| Privacy policy and terms | [src/constants/legal.js](src/constants/legal.js) |
| Photos and their descriptions | [src/constants/photos.js](src/constants/photos.js) |
| Links in the header, the footer and the call bar | [src/constants/navigation.js](src/constants/navigation.js) |
| Fields of the forms and their error messages | [src/constants/forms.js](src/constants/forms.js) |
| Page titles, descriptions and the site's address | [src/constants/seo.js](src/constants/seo.js) |
| Colors, sizes and font names | [src/theme/theme.css](src/theme/theme.css) |
| Buttons, forms, sections and other shared parts | [src/components](src/components) |
| How things move | [src/constants/motion.js](src/constants/motion.js) |
| Hosting settings, for Firebase Hosting | [firebase.json](firebase.json) |
| What parts of the site share, in Redux | [src/store](src/store) |

While `npm run dev` runs, <http://localhost:5173/components> shows the shared parts in all of their looks. It isn't part of the finished site.

The look comes from a Figma design.

## Before the site goes live

1. **Give the forms somewhere to go.** There is no server yet, so until this is done the forms ask visitors to call instead. Copy [.env.example](.env.example) to `.env`, put the address of a form service or your own server in `VITE_FORM_ENDPOINT`, and build again. It gets a POST with JSON. On Firebase Hosting, also add that address after `connect-src 'self'` in [firebase.json](firebase.json), or browsers block the request.
2. **Have the owner and a lawyer check the privacy policy and the terms.** Then put the date in `EFFECTIVE_DATE` in [src/constants/legal.js](src/constants/legal.js). That takes away the draft note and lets search engines list both pages. The policy names what the quote form asks for, but not the optional email field on the services page.
3. **Confirm with Alexander:** that he owns alexanderroofing.biz, which services he offers (tile work above all), whether estimates are free, and which cities he serves. The description of the home page says "free estimate".
4. **Let search engines in.** The site is online for a first look at <https://alexanderroofing.web.app>, but the whole site stays out of Google until launch. Take the line with `X-Robots-Tag` out of [firebase.json](firebase.json) and publish again: see [Publishing](#publishing).
5. **Connect the domain.** In the Firebase console, under Hosting, add `alexanderroofing.biz` and let `www` redirect to it.
6. **Send `/sitemap.xml` to Google Search Console**, and add the site to the Google Business Profile.

## Publishing

The site is on Firebase Hosting, in the project `alexanderroofing`. To publish a newer version, run `npm run build` and then `npx firebase-tools deploy --only hosting`, signed in with the Firebase account that owns the project. To take the site offline, run `npx firebase-tools hosting:disable`.

## State

Redux holds what several parts share: whether the menu and each form are open, the section on screen, and what a visitor typed, so one form fills in the next. What only one component needs, such as the errors of a form, stays in that component with `useState`.

## Search engines

- **The text:** `npm run build` puts the text of each page in its HTML file, with [scripts/prerender.js](scripts/prerender.js). A page may not depend on the date, the window or saved data while it first shows, because the build has none of those.
- **The address:** the sitemap, `robots.txt`, share tags and structured data all follow `site.url` in [src/constants/seo.js](src/constants/seo.js).
- **Reviews and questions** are only text on the page. Leave them out of the structured data: Google doesn't show stars that a business gives itself.

To add a page, put it in `src/app/pages`, give it a route in [src/App.jsx](src/App.jsx), and a title and description in [src/constants/seo.js](src/constants/seo.js).

## Packages

`overrides` in `package.json` gives the test tools newer versions of three packages with known security problems. None of the three is in the finished site. Once Jest uses the newer versions itself, the overrides can go.
