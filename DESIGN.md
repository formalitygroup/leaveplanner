---
name: PMA Internal Tools
version: 2.0
source: PMA Global document templates (colours from the logo, DM Sans) with the Landed desktop layout, Dec 2026
direction: technical
colors:
  ink: "#231F20"          # logo wordmark: headings, primary text
  ink-2: "#5C6770"        # logo globe grey: secondary text, table headers, labels
  ink-3: "#687076"        # hints, metadata, weekend dates (passes 4.5:1 on page and surface)
  page: "#F4F5F1"         # app background (template paper)
  surface: "#FFFFFF"      # data sheets, tables, inputs
  line: "#D8DDD7"         # borders, dividers (template rule)
  line-2: "#E9ECE7"       # inner cell dividers
  header-row: "#F8F9F6"   # table header background
  shade: "#E3E6DF"        # weekend tiles
  tile: "#F2F4EF"         # empty working-day tile in day grids
  hover: "#F6F8F3"
  selected: "#EFF5E8"
  green: "#81BD41"        # logo green: rules, bars, marks and the primary button fill. NEVER text on white
  green-text: "#4D652F"   # dark green that passes contrast: links, active text, focus ring, selected outline
  rail: "#282E31"         # charcoal top menu bar (the reversed-logo background)
  ring-ok: "#2EB84F"      # cover ring, target met (graphics only, never text)
  ring-mid: "#F7931E"     # cover ring, half or more
  ring-low: "#EF3B3B"     # cover ring, under half
  success: "#3E7A22"
  warning: "#B25000"
  danger: "#C8102E"
typography:
  family: '"DM Sans", sans-serif'
  load: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&display=swap'
  scale: { xs: 11px, sm: 12px, body: 13.5px, md: 15px, lg: 17px, xl: 20px, h2: 24px, h1: 28px }
  weights: { body: 450, label: 600, heading: 700 }
  tracking: { headings: -0.02em, body: 0 }
  numbers: tabular figures everywhere (font-variant-numeric: tabular-nums)
radius: { control: 7px, sheet: 8px, modal: 12px }
shadow: none
spacing: { unit: 4px, sheet-padding: 18px, grid-gap: 20px, header-height: 68px, rail-width: 84px, table-row-height: 44px, table-header-height: 40px }
---

# PMA Internal Tools: design rules

The house style for every internal PMA tool (Leave planner, Onsite, Site Shop, Stocktake, RFP hub, dashboards).
Agents building or restyling any of these tools read this file first and follow it.
It is the only design rulebook: anything in a grepo that clashes with it goes.

## Direction: technical

Read like a printed duty roster or a well-kept ledger, in PMA Global's own colours.
The PMA document templates set the tone: near-black ink, slate labels, warm paper greys,
lots of white space and the logo green used only as a rule or a mark.
Real data, dense but calm. Hierarchy comes from type size, weight and space, not from boxes.
People in the warehouse, accounts, management and sales all use these tools, so keep it plain
without talking down to anyone.

## Hard no's

These are why output looks "AI-generated". Never use them:

- Coloured tiles or KPI cards with tinted backgrounds; rows of identical number tiles
- Coloured accent stripes on cards, tinted card headers, boxes around every section
- Rounded pill/badge labels with pastel fills. Show status as text, with a 6px square if needed
- Muted pastel "AI" palettes, purple or indigo gradients, glow effects, drop shadows
- Inter, Roboto or system fonts as the face. DM Sans only
- Centred three-card heroes, big hero sections, taglines. Open straight on the data
- Emoji or decorative icons in headings
- Filler copy, lorem ipsum, "Feature one / Feature two". Use the real content
- Green text on white or paper: it's too pale to read. Use green-text

## Colour use

- Neutrals do 95% of the work: ink, ink-2 and ink-3 on page and surface.
- `green` is the brand mark. Use it for 2px section rules, progress bars, the active menu marker
  and the primary button fill (with ink text on it, never white).
- `green-text` is the accent for anything that must be read or must stand out as text:
  links, the active tab, today's date, the selected outline and the focus ring.
- `success`, `warning` and `danger` are text colours for status and variances (a count below
  minimum in danger, "to confirm" in warning). Never fill a card or tile with them.
- Data may carry its own colour where the colour is the data (leave codes in a roster, chart
  series). Keep those fills strong, readable (4.5:1 for the letter on its fill) and editable.

## Layout

- A full-width charcoal (`rail`) menu bar across the top, 60px high and sticky on desktop: the PMA globe
  mark, the tool name (17px/700, white), page links as text (white at 72%, the current page white with
  a 3px `green` underline), then on the right the save status, search, secondary actions and Lock.
  Buttons in the bar are outlined in white at 22%. No side rail.
- Filters for a view (teams, periods) sit inside the view as text tabs with a 2px `green` underline.
- Content: one main column. A right column (320 to 380px) only where it shows something live, such as a colour preview; day grids use the full width. Only the data sheet
  (the table or grid) sits on a white `surface` with a 1px `line` border and 8px radius.
  Everything else sits on the page and is separated by space and a single rule: a 2px `green`
  rule starts a section, a 1px `line` rule separates items.
- No rounded backgrounds, pills or highlight boxes behind names or labels. A selected row is shown by
  its name turning `green-text` and bold.
- The page title of a view is the thing it shows, large: 28px/700, e.g. "4 Jan – 17 Jan 2027".
- Key figures go in one line of text ("27 of 29 in today · 2 away · 6 to confirm"), not tiles.
- Phone: the menu bar wraps and scrolls away with the page; 44px targets; body text 16px.
  Wide tables scroll inside their sheet.

## Tables (the core component)

- 13.5px body text, 44px rows (30px in dense rosters), `line-2` cell dividers.
- Header cells 12px/600 ink-2 on `header-row`, 40px high, `line` bottom border, sticky on long tables.
- Group heading rows: 12.5px/700 ink with a 2px `green` top rule, the count beside in ink-3.
- Numbers right-aligned (centred in day columns) with tabular figures. Money as NZD, e.g. $1,234.50.
- Hover row `hover`, selected row `selected` with a 3px `green` bar on its first cell.
- Weekends and public holidays: `shade` columns.

## Day grids (rosters, leave, calendars)

Any grid of people by days is built from separate tiles, never a ruled spreadsheet:

- Every day is its own square tile with a 4px radius and a 3px white gap all round
  (`border-spacing: 3px` on a white sheet). No cell borders or gridlines.
- Tiles are sized to the screen and always square: 30 to 58px, worked out from the width available.
  The default period is "Fit": as many whole weeks as fit with tiles of at least 41px; people can
  also pick 1, 2 or 4 weeks. On phones a week fills the width. When a chosen period would squeeze tiles
  under 40px, the grid cinches: weekend columns go half-width, and tiles may go down to 22px, so the whole period fits without scrolling sideways.
- Text scales with the tile: symbols about 36% of the tile (11 to 16px), names 14px, dates 14px/700.
- Select by dragging: a drag draws a rectangle across days and people (weekends and closed days
  inside it are skipped). Click selects one tile, shift-click stretches from the last one,
  Ctrl-click adds or removes one, clicking a name selects that person's working days in view.
  The grid scrolls when a drag reaches its edge.
- Empty working day: `tile`. Day off (weekend, public holiday): `shade`. A value fills its tile in
  its own colour with its symbol centred (11px/700; symbols up to 4 characters shrink to fit).
- While days are selected, the person's whole row fills `selected` with a 3px `green` bar on the name, the
  row scrolls to the middle of the grid, and an edit bar fixed to the bottom of the screen (same `selected`
  fill, 2px `green` top rule) shows who and which days, with every status as a button and its key.
  Setting a status clears the selection straight away and says what was set ("Ctrl+Z to undo").
- Every tile behaves like a button: hover draws a 1.5px ink-3 inset outline, selection a 2px
  `green-text` inset outline with a white inner ring.
- Public holidays are a value like any leave type: symbol PH, a pale grey tile with diagonal stripes,
  filled automatically for everyone on the public-holiday dates.
- Any value may carry a pattern (diagonal either way, horizontal, vertical, cross-hatch, dots, grid)
  in its own pattern colour, on top of its fill. Patterns are thin (1.5 to 2px lines every 7px) so
  the symbol stays readable.
- Today is marked in the date header only: `green-text` date with a 2px underline.
- Weeks are separated by space only: a 9px extra gap before each Monday. No lines, no week shading,
  no alternating colours.
- Section rows (teams) have no tiles: a chevron, the bold name and count, with space above. Clicking
  folds the section away (remembered on that device).
- Each person row starts with a six-dot grip (ink-3) for dragging people into order; the order is shared.
  A "Custom" filter shows only the people ticked under "Choose people" (remembered on that device).
- Dates in the header are buttons: clicking one opens the day panel (a plain white drawer from the right,
  green rule under its heading): who's in (by team) and who's away first, then that day's FF jobs as
  collapsed rows (chevron, job number, client, description, staff count) that open to the full details.
- A day with FF jobs shows "JOBS n" under the date: white bold text on a solid charcoal (rail) label,
  3px corners.
- A person on a job that day gets a 6px ink dot in the top-right of their tile; red if they're on leave too.
- Clicking a person's name opens a notes row under them (editors only); clicking it again or another name
  closes it. A small three-line icon after the name means they have notes.
- Crews (e.g. Dispatch) are a second grouping under Settings; Crew and Group by appear in the filters once one exists.
- Settings is one page with text tabs (People, Teams and crews, Leave types, Public holidays, FF jobs,
  Page colours); one section shows at a time with its own How to use this page. Editable names in tables
  are borderless until hovered. Tick boxes on People allow moving several people to a team or crew at once.
- Reports: a "Build a report" sheet (dates with quick ranges, working days or every day, team/crew,
  tick what to include) above the report itself, set like a PMA document: large date title, a facts
  line under a 2px green rule, then sections each starting with a 2px green rule. Prints landscape
  without the menu or builder; Export to Excel gives the same sections.
- The counts in the facts line are buttons that filter (click again to clear); the active one is underlined.
- Sort and Show sit at the right of the team tabs as plain selects, with a text "Reset" link when either
  is changed. Both work on the leave in the dates shown. The drag grip only shows in "My order".
- Day-level counts (cover) sit under the dates as a number inside a ring (the ring is the tile size,
  max 46px; number about 36% of it, 700 weight, ink). The ring fills against the target (the team's
  minimum if set, otherwise its headcount): bright `ring-ok` green when met, `ring-mid` orange from
  half up, `ring-low` red under half. These brighter colours are for rings only, never text. Zero shows an empty grey ring with an ink-3 number.

## Controls

- Primary button: `green` fill, ink text, 7px radius, 36px high (44px on touch), 600 weight.
- Secondary button: white, 1px `line` border, ink text.
- Segmented choices: squared button group, 1px `line` border, the chosen one ink fill with white text.
- Inputs: white, 1px `line` border, 7px radius, 36px high; focus is a `green-text` border plus a soft green ring.
- Keyboard: where a tool sets values repeatedly, offer letter shortcuts and Ctrl+Z undo, and say so.
- Wording says exactly what happens ("Export to Excel", "Add staff", "Open planner"), never "Get started".

## Help on every screen
Every screen has **How to use this page**, opened from a "How to use this page" button in the menu bar
(not shown on the page by default). It opens in the right-hand panel, set like the PMA document clauses:
numbered rows with the number in `green-text` in a narrow left column and one short instruction each.
The lock screen, which has no menu bar, shows it under the form.

## Copy

- NZ English spelling. Dates as 10 Dec 2026 (or Tue, 5 Jan in grids), times consistent within a tool.
- Labels are short nouns. No explanation unless the user asked for one or it's in How to use this page.
- Empty states use one line, e.g. "No staff match. Clear the search or pick another team."
