# Daily Trivia Ladder: notes before launch

This file sits outside `docs/`, so GitHub Pages does not publish it.

- **What it is:** a free daily general-knowledge trivia game. Ten questions per day, easy to hard, one wrong answer ends the climb.
- **Template:** daily-game (ladder mechanic)
- **Who searches for it:** someone on a break typing "daily trivia game", "free trivia questions today" or "general knowledge quiz". Most growth will come from people sharing their score, not from search.
- **Live address for now:** https://welles-carbert.github.io/Trivia/ (placeholder base URL used in every canonical tag, sitemap.xml and robots.txt; the repo name's capital T matters)

## Placeholders to fill (search the code for these)

| What | Search for |
|---|---|
| Contact email (a free email made for this site) | `{{CONTACT_EMAIL}}` (contact.html, privacy.html) |
| Affiliate link (trivia board games, About page) | `AFFILIATE LINK` |
| Affiliate programs joined | `EDIT` (affiliate-disclosure.html) |
| Ad spots (index, practice, how-to-play) | `AD SPOT` |
| Launch day for ladder #1 | `LAUNCH_DATE` in docs/assets/app.js (now 2026-11-20) |
| Domain: replace `https://welles-carbert.github.io/Trivia/` in every file in docs/, then add a CNAME file | the live address |

## Things to know

- **30 ladders, then repeats.** Ladder numbers count from `LAUNCH_DATE`. With 30 ladders, day 31 replays ladder #1. Set `LAUNCH_DATE` to go-live day, and ask Claude for more ladders before day 30.
- **Ad spacing.** The ad spots on the two game pages sit 150px below the game, as AdSense asks for games. Keep that gap when the real ad code goes in.
- **No server.** Streak, stats and today's progress live in the player's browser. No leaderboards or "you beat X% of players" (that would need a server, and a fake number would break the rules).
- **Not for kids under 13.** Keep it aimed at teens and adults (extra ad rules apply to sites for children).

## Unverified items (check before launch)

All 300 questions were read and checked on 2026-12-03. 33 were reworded where the fact was wrong, disputed or worded badly (for example: gallium is not the only liquid-ish metal besides mercury, "Take the 'A' Train" was written by Billy Strayhorn, the tiramisu question was broken). Answer letters were also shuffled: the draft put 290 of 300 answers on B or C. These still rest on commonly cited figures rather than a primary source:

1. 25.9 Canada and lakes: "about 62% of the world's lakes larger than 10 hectares" (from a 2016 global lake survey, HydroLAKES).
2. 1.6 Bowling "turkey" name origin (told as "usually traced to").
3. 12.2 Margherita pizza 1889 story (told as "the story goes").
4. 14.7 Dolly Parton writing both songs the same day (told as "she has said").
5. 16.10 Mansa Musa and the price of gold in Cairo (told as "dropped for years").
