# Our New Year's Eve — Love Invitation ❤️

A small, editable React + Vite romantic invitation website.

## Run locally
1. Install Node.js (18+ recommended).
2. Open this folder in VS Code / terminal.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Personalize everything
Edit `src/data/invitationData.js`. This is the central content file:
- Names and nickname
- Love letter paragraphs
- Memory image paths, captions and dates
- Event time, location and dress code
- Invitation and confirmation messages

## Add your photos
Put your photos in `public/images/memories/` and update the paths in `invitationData.js`.
The starter data expects:
- `memory-01.jpg`
- `memory-02.jpg`
- `memory-03.jpg`

You can add as many memory objects as you like. The memory book navigation updates automatically. If an image is missing, a graceful placeholder appears.

## Add background music
Place a royalty-free or personally licensed instrumental MP3 at:
`public/audio/romantic-instrumental.mp3`

Music playback is requested directly from the **Open Your Surprise** click (to satisfy browser user-gesture rules), and the floating music control appears after the opening screen. If the file is missing, the website continues to work and shows a small reminder.

## Countdown
Edit `eventDate` and `countdownTarget` in `src/data/invitationData.js` to change the event date and countdown target.

## Notes
- Built with JavaScript, JSX, CSS, Framer Motion and Lucide React.
- No backend or database.
- Mobile-first responsive layout.
- Reduced-motion preference is respected in CSS.
- The browser's built-in audio playback is used; no audio file is bundled.
