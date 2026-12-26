# Durratussharaf Ghadiali

The personal website of Durratussharaf Ghadiali, a physiotherapist in Mumbai, India. It is a single scrolling page covering what she treats, her experience, skills, education and research, and how to contact her.

Built with [Next.js](https://nextjs.org), React and TypeScript, with plain CSS and no other runtime libraries.

## Run it on your computer

You need [Node.js](https://nodejs.org) 24 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for editing, with live updates |
| `npm run build` | Builds the finished site |
| `npm start` | Runs the finished site after a build |
| `npm run lint` | Checks the code for mistakes |

## Change the content

- **Wording and links:** everything is in `app/content.ts`, including the email, Instagram and LinkedIn links.
- **Photo:** save an upright photo as `public/photo.jpg` (`.jpeg`, `.png` and `.webp` also work), then restart the site. Until then, a moving figure fills the space.
- **Colours and layout:** `app/globals.css`. The colours are at the top.

## Where things are

```
app/
  content.ts      All the text on the site
  page.tsx        The page and its sections
  globals.css     Colours, type and layout
  layout.tsx      Fonts, page title and description
  components/     Header, moving figure, treatment areas, scroll effect
public/           Her photo goes here
```

## Licence

The code is under the [MIT Licence](LICENSE). The written content, photographs and personal details are not: they belong to Durratussharaf Ghadiali and may not be reused without permission.
