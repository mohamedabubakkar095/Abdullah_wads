# Mohamed Abdullah & Sumaiya Begum — Muslim Nikah Wedding Invitation

A luxury, responsive React + Vite + Tailwind CSS wedding invitation website celebrating the Nikah Ceremony of **Mohamed Abdullah** & **Sumaiya Begum** on **Sunday, 13 December 2026 at 12:00 PM** (`1448 Rajab – 3`) at **Vasantham Wedding Mahal, North Manamelkudi – 614620**.

## Customizing Wedding Details

All official wedding information, names, dates, addresses, portraits, and the Google Maps URL are centralized in:

- `src/data/weddingData.js`

### Adding Couple Portraits

Place your portrait image files in `public/images/` matching the paths referenced in `src/data/weddingData.js`:

- `public/images/groom-portrait.jpg`
- `public/images/bride-portrait.jpg`

### Wedding Nasheed Background Audio

The floating audio player at the bottom-right uses `public/music/Wedding.mp3` (`/music/Wedding.mp3`, **Wedding – Muhammad Al Muqit**). On initial load it attempts browser-compatible muted autoplay and immediately unmutes with sound when the visitor clicks **Open Invitation**, continuing smoothly while scrolling across sections with Play/Pause, Mute, and Volume controls. You can customize the track title or file path in `src/data/weddingData.js`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

This project includes `vercel.json` configured for Vite (`npm run build` -> `dist`). Connect the repository in Vercel or run `vercel --prod` to deploy.

