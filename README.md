# Leave planner

Team leave calendar for PMA Global. Staff by day, every leave type, set by clicking days and picking a status. Built to the shared DESIGN.md house style.

The whole site is `index.html`: one file, no build step.

## How it works

1. Open the site and enter a code. A **view code** shows the calendar read-only. An **edit code** can change leave and settings.
2. **Calendar:** click a day in someone's row (shift-click for a range), then pick a status on the right. The "in" counts at the bottom show cover per team per day.
3. **Settings:** colours for every leave type and the page, staff, teams and public holidays.
4. Everything saves as you go. Undo (or Ctrl+Z) steps back through recent changes. Export to Excel downloads a CSV of the whole calendar.

Sick, bereavement and family violence leave are sent to view-only access as "Private" by the database itself, so the reason never reaches a view-only browser.

## Saving

`config.js` holds the Supabase Project URL and publishable key. The database setup (two tables and two functions) is in the setup SQL kept outside this grepo, because it contains the access codes.

With `config.js` left empty, the site opens with edit access and saves in this browser only.

## Hosting

Served with GitHub Pages from `main` at the grepo root, at https://leave.mdev.nz/ (set in `CNAME`). DNS: a CNAME record for `leave` on mdev.nz pointing to `formalitygroup.github.io`.
