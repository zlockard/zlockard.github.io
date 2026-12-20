# Event posts

All events, including movie nights, use the same `event` container and date-card
styling. There is no event type parameter: the content determines what appears
inside the event.

Create a draft using the event archetype:

```powershell
hugo new content --kind event posts\2027-6-12.md
```

Set the post's `title` to the date and time displayed on its card, update `date`,
and set `draft = false` when ready to publish. Keep the post under `content/posts`
so it appears alongside movie nights.

```toml
+++
title = 'Saturday, June 12th (8:00PM)'
date = 2027-06-12T20:00:00-07:00
draft = false
+++
```

The `event` container takes no title or type parameters. Titles belong to its
content objects: use the optional `title` on `party` for a party heading, or
the `title` in the movie's data file for a movie name.

## Post boxes

All posts use the same boxed style in listings, including the first post on the
home page. To remove the box for an individual post, add this to its front matter:

```toml
hideBox = true
```

This removes the background, visible border, rounded corners, and shadow
in home, posts, and category/tag listings, including paginated pages. Padding,
alignment, and typography stay consistent with boxed posts. Omit `hideBox` or
set it to `false` to keep the normal box. Individual post pages are unaffected.

## Parties

A `party` contains an optional title and a Markdown description. Its title,
content alignment, and spacing use the same layout and styles as movie summaries:

```text
{{<event>}}
{{<party title="Game Night">}}
Bring a **favorite game** to share.

- Games start at 8 PM.
- [See the details](https://example.com).
{{</party>}}
{{</event>}}
```

For a heading-only party, leave the `party` body empty. Omit its `title` for a
body-only party. Each party can have its own heading, and an event can contain
multiple parties. Events work in post
listings and on the individual post page.

To opt into orange lettering with a black outline, set the party's `titleclass`
to `text-orange-outline`:

```text
{{<party title="Halloween Party!" titleclass="text-orange-outline">}}
{{</party>}}
```

The class uses 24px, extra-bold lettering with an orange fill and a 2px black outline,
preserving the title's left alignment. Omit `titleclass` for the normal title
style. The CSS class can also be reused on other text elements.

## VHS Shelf

The projector-style switch beside the cassette badge toggles dark mode and
remembers the selected theme in the browser. The badge, shelf, filters, and tape
details all follow that choice and use the same palette as the event cards and
year navigation, with a Midnight Teal accent on the cassette icon, toggle knob,
shelf border, and Mystery Tape button. The header controls share one height,
and the shelf's search field and dropdowns are the same height.

The header's **VHS Shelf** cassette badge opens `/vhs-shelf/`. Hugo builds the shelf
from published, past movie-night posts; there's no separate list to maintain.
Draft events are excluded even when previewing the site with `--buildDrafts`.
The shelf groups repeat screenings by movie ID. It shows the shared write-up and
links each screening date to its event, with companion films listed in a **Screenings**
panel styled like **Movie facts**. Search, filters, and
Mystery Tape run in the browser; the shelf and screening links also work
without JavaScript.

On the shelf, **Watch trailer** sits directly below the movie's title and credits
and opens the YouTube player inline on desktop and mobile. The player loads only
when opened, without autoplay.
Hiding the trailer or closing the tape details unloads the player.
The shared player fills the available width without overflowing, stays at least
200 pixels tall on phones, and requests inline playback rather than fullscreen.
Below 1200px, tape details open across the shelf instead of in the desktop
side drawer, giving the player more room on tablets in landscape.

## Movie nights

A movie night is an event containing movie IDs, in screening order:

```text
{{<event>}}
{{<movie id="savage-beach-1989">}}
{{<movie id="malibu-express-1985">}}
{{</event>}}
```

Each ID is the filename (without `.yaml`) in [data/movies](./data/movies).
For a new film, create a file named `title-year.yaml` and use the same ID in
every screening. Existing movies can be booked again without duplicating
their metadata.

```yaml
title: "Movie Title"
year: 2027
length: 90
director: "Director Name"
rating: "PG"
imdb: "tt1234567"
poster: "/posters/movie-title-2027.svg"
trailer: "YOUTUBE_ID"
summary: |-
  A short description. Simple HTML such as <em>italics</em> is supported.
facts:
  - text: "One plain-text fact on a single line."
    source: "https://example.com/production-notes"
```

`title` and `year` identify the film for readers; `length` is in minutes.
Omit any optional field you don't have. `trailer` and `botw` take YouTube video
IDs. For `facts`, aim for three to five single-sentence entries. Cite a source
that supports each claim, and leave out anything you can't verify. Only the
VHS Shelf shows a **Movie facts** section, visible as soon as the tape details
open; event pages and listings omit it.

When a particular event needs a different trailer, write-up, or badge, give the
movie file a `variants` mapping keyed by a descriptive name (existing variants
use the event's filename, such as `"2026-7-25"`). Put only the overridden fields
under that key and select it with
`{{<movie id="women-on-the-run-1993" variant="2026-7-25">}}`. The VHS Shelf
continues to use the main entry. A reference to a missing movie or variant fails
the build.

Below 1200px, a trailer displays a keyboard-accessible, ticket-style
**Watch trailer** button below the movie's details. Opening it loads the YouTube
player inline, without autoplay or animation. **Hide trailer** removes the player
to stop playback; reopening loads a fresh player. On an initial mobile page load,
YouTube is not contacted until a trailer is opened.

On desktop, players load immediately beside the movie details, with no disclosure
button. Switching to the mobile layout collapses and unloads the players;
switching to desktop restores them without autoplay.

The player area immediately shows a static **Loading trailer...** status until
the iframe's load event fires. This reserves the video's space without animation;
it indicates iframe loading, not YouTube's subsequent video buffering. Reported
iframe errors display a retry instruction. There is no separate YouTube link.
Without JavaScript, a message explains that it is needed to watch trailers here.
Inline player loading, loading status, and breakpoint changes are handled by
`layouts/partials/extend_footer.html`.

Movies have no visible feature-number labels. An **And then...** divider appears
before the second and subsequent movies within each `event`; parties do not
affect this sequence. Year,
runtime, and rating appear as small, bold-text chips with contrasting 2px borders,
with the director on a separate line.

The collection uses original illustrated artwork in `static/posters/`,
not official film posters. All 69 movies across 82 screenings have raster-painted
sleeves embedded in self-contained SVG wrappers. Repeat screenings share the same
artwork. Each
design shows an illustrated case on the left and a VHS
cassette partly slid out to the right, with vertically stacked reel windows.
Sleeve fronts use an approximately 7.4:4.1 height-to-width ratio, excluding the
perspective bevel.
The covers use atmospheric, non-graphic, movie-specific scenes, varied palettes,
and title treatments loosely inspired by each film's primary IMDb image. They
do not copy official artwork, actor likenesses, or traced logos. The VHS shape
stays consistent. Sleeve titles are rasterized and cassette labels use fitted
vector outlines, so visitors do not need the fonts used to draw them. No fonts
are downloaded and the site's typography is unchanged. These do not use TMDB
assets or require TMDB attribution.
Set `poster` in the movie's YAML file, or omit it to use the automatic
title-and-year mockup. Put local poster files under `static/posters/`. Poster images are lazy-loaded,
and the full movie title always remains readable beside the poster.

The [complete comparison gallery](static/posters/prototypes/collection-comparison.html)
shows archived previous covers beside the current illustrated sleeves for all
69 movies. The [2026 comparison gallery](static/posters/prototypes/2026-comparison.html)
still shows the original 16 approved designs, unchanged by the rest-of-collection
rollout. This is the default style for future poster
generation, documented in the
[poster instructions](.github/instructions/movie-posters.instructions.md).
The approved SVGs and companion `*-sleeve.png` files are in `static/posters/`;
the previous covers are preserved under `static/posters/prototypes/originals/`.
Existing event-page poster paths are unchanged. The designs embed PNG artwork in the
existing SVG VHS construction and use outlined tape-label lettering. Their
title treatments loosely echo the type styles and colors of the IMDb reference
posters, using local fonts rather than traced logos or copied poster assets. The
gallery includes large, 84px, and 72px views with light/dark backgrounds.

The optional `movietag` image in a screening variant
(for example, `movietag: "/events/bestof.png"`)
is centered directly above the summary text, independently of the poster and
movie details. Put local tag images under `static/`; they scale down to fit on
small screens.

Home and posts listings include right-aligned **Browse by year** links on the
same row as the left-aligned light/dark selector. On small screens the text label is hidden, keeping the selector and
year buttons on one row; extra years can scroll horizontally. Each link jumps to the
first event for that year on the appropriate existing pagination page; these
are not separate archive pages. Links are generated from published event posts
(including drafts when enabled), skip informational/season-divider posts, and
update automatically when pagination changes.

An event can mix parties and movies in any order. Party rendering belongs
to `party`, and movie layout belongs to `movie`, so the container
does not need to know what kind of event it holds. This also keeps Markdown
rendering separate from trusted shortcode HTML without enabling raw HTML in
the site's Markdown configuration.

Use `event` for all event containers. The old `movienight` alias has been removed.

Preview drafts and future events with `.\test.cmd`. Build published posts,
including future events, with `.\build.cmd`.

## Theme development

The backyard-drive-in layout keeps the original white/light-gray and charcoal
palettes, with neutral headings and accents. Headings and trailer buttons inherit
the original body system-font stack; no font downloads are needed. Arrival dates and times still
come from the post's `title`, not its publication timestamp. There are no theme
animations, press scaling, fades, or smooth scrolling.

For a season break, use `hideBox = true`, `hideTitle = true`, and
`hideMeta = true` in the post's front matter, then use the existing `rawhtml`
shortcode:

```text
{{<rawhtml>}}
<div class="season-divider">
  <p class="season-divider-label">That's a wrap</p>
  <h2>Previous Nights 2026</h2>
</div>
{{</rawhtml>}}
```

This is presentation only: it does not change sorting or automatically group
events by year.

This site uses a deliberately slimmed-down local copy of PaperMod in
`themes/PaperMod2`, not the full upstream feature set.

- Event shortcodes and their shared wrapper live in `layouts/`.
- Page/list templates and shared header, footer, metadata, and asset loading
  live in `themes/PaperMod2/layouts/`.
- Event-specific styling and responsive movie/trailer rules live in
  `themes/PaperMod2/assets/css/extended/custom.css`.
- General layout and Markdown styles live in the theme's `css/common/` directory.
- English UI strings live in `themes/PaperMod2/i18n/en.yaml`.

The retained theme supports event listings, individual posts, pagination,
categories/tags, RSS, metadata for link previews and search engines, dark mode,
and scroll-to-top navigation. Search, archives, profile/home-info modes, social
icons, sharing buttons, comments, cover-image UI, table of contents, post-to-post
navigation, edit/canonical footer links, code-copy buttons, Chroma stylesheets,
unused theme shortcodes, and non-English translations have been removed.
Generic Markdown typography and image rendering are still supported.

Movie details and trailers sit side by side at 1200px or wider and stack at
narrower widths. Trailers use a 560px-wide cell side by side and the full
available content width when stacked. The player uses a 16:9 frame unless its
200px minimum height takes precedence. The same 1199.98px media query drives CSS
and player loading.

After changing CSS, increment `params.assets.styleSheetVersion` in `hugo.toml`
to invalidate cached stylesheets. Keep the PaperMod license and CSS attribution
when editing the vendored theme. Upstream updates must be reviewed selectively,
because copying the full theme back in would restore removed features.
