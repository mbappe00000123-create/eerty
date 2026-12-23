# ELITE EUROPEAN eFOOTBALL LEAGUE — SEASON 04

A responsive, public-access football league management website built from the supplied club, manager and player image sheets and the original 30-fixture schedule.

## Included
- Six clubs and 138 player avatars, with the 23-player ordering preserved for each club.
- Twelve manager portraits in supplied order, converted to black-canvas / charcoal-circle avatars and displayed in a 4 × 3 manager picker with unique club appointment logic.
- Six supplied club logos. Individual avatar PNGs and six 5 × 5 (last row 3) player contact sheets plus one 4 × 3 manager contact sheet are included in `assets/avatar-sheets/`.
- All 30 fixtures in the supplied order and stadiums.
- Automatic standings (points, goal difference, goals scored), goal/assist leaderboards, ratings and goalkeeper stats.
- Match centre, goal event editor, ratings editor, manager selection, news desk and reset controls.
- Netlify Function backed by Netlify Blobs for shared persistent data.

## Deploy to Netlify (recommended)
1. Extract the ZIP.
2. Create a new GitHub repository and upload the contents of this folder (keep `netlify.toml`, `netlify/`, `assets/`, `data/`, `index.html`, `styles.css`, `app.js`, and `package.json`).
3. In Netlify, choose **Add new site → Import an existing project** and connect the GitHub repository.
4. Use the default build settings in `netlify.toml` (publish directory `.`; functions directory `netlify/functions`). No build command is required.
5. Deploy. Netlify Functions and Netlify Blobs are available to the deployed site; the function creates/uses the `elite-european-efootball-s04` store automatically.
6. Open the deployed URL. The first load reads the bundled seed structure; the first saved change writes the shared tournament data to Netlify Blobs. Subsequent visitors read that same shared dataset.

## Updating the league
Use the website navigation. Open **Fixtures & results** to edit a match, add/edit/delete goals (including goal and assist minutes), and record player ratings and home/away goalkeeper saves. Open **Clubs & squads** to appoint managers. Open **League news** to create, edit or delete articles. The standings and leaderboards are calculated from saved match data.

## Important public-access warning
This site intentionally has no login, PIN, password, or permission checks, as requested. Therefore **any visitor can edit or reset shared tournament data**. Do not use it for private or high-integrity records. Anyone can also call the public Netlify Function directly. A public write endpoint cannot be made abuse-resistant without some form of access control or rate limiting.

## Local preview
Open `index.html` in a browser. The site uses bundled seed data and saves changes to browser local storage. Shared cross-device persistence requires deployment to Netlify so the function can access Netlify Blobs. If opened as a local file, browser fetch restrictions may apply; use a simple local static server for the best preview.

## Data notes
- Player and manager portraits are cropped from the supplied image grids in their original row-major sequence. Player names and club groupings follow `Players and Manager List.txt`.
- The player image sheets show 5, 5, 5, 5, 3 portraits per club. Manager sheet is 4 × 3. Club logo sheet is 3 × 2.
- Goalkeeper clean sheets and goals conceded are derived from full-time match scores. Saves are manually recorded per club in the match statistics editor.
- A match is included in standings only when its status is **Full Time**.
