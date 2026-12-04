// International Housing Markets work tracker: the hand-written content.
// Edit this file to update the tracker. The commit log comes from data/commits.js
// (refresh it with: python tools/build_work_log.py).
//
// status: "done" | "building" | "planned" | "paused"
// progress: 0-100 (used for "building" items)

window.IHM_TRACKER = {
  updated: "2026-12-04",
  goal: 80, // markets in "Around the World in 80 Housing Markets"

  // One building per market or project on the street. words = length of the published piece.
  street: [
    { name: "Germany",  status: "done",     words: 4009, href: "../Germany.html" },
    { name: "Japan",    status: "done",     words: 5115, href: "../Japan.html" },
    { name: "Oman",     status: "done",     words: 2680, href: "../Oman.html" },
    { name: "Ireland",  status: "done",     words: 7162, href: "../Ireland.html" },
    { name: "Korea",    status: "building", progress: 65 },
    { name: "Prime map", status: "building", progress: 80, href: "../prime_database/index.html" },
    { name: "Italy",    status: "planned" },
    { name: "Hong Kong", status: "planned" },
    { name: "Netherlands", status: "planned" },
    { name: "Career", status: "planned" },
  ],

  stats: [
    { v: "4", l: "Full market studies", hot: true },
    { v: "19k", l: "Words published" },
    { v: "174", l: "Prime schemes mapped" },
    { v: "53", l: "Countries on the prime map" },
  ],

  achievements: [
    { d: "2025-11-03", t: "Site launched",
      n: "First version of International Housing Markets went up, with early pages for Japan, Korea, Italy, Hong Kong, Berlin and Antarctica." },
    { d: "2025-12-19", t: "Interactive world map and photo banner",
      n: "D3 world map on the homepage with clickable markets, a rotating photo carousel, and the Housing Registry." },
    { d: "2026-01-27", t: "Own design system",
      n: "Moved off Simple.css to the site's own look: Petrona type, black and white, orange accent, Bauhaus hard edges." },
    { d: "2026-02-13", t: "Oman published",
      n: "First full market study on the new template, from Muscat towers to social housing and the doors of Oman. About page and profile added." },
    { d: "2026-03-16", t: "Reader features",
      n: "Photo lightbox, side contents panel, drop caps and a faster-loading banner." },
    { d: "2026-05-15", t: "Japan and Germany published",
      n: "Two long-form studies (5,100 and 4,000 words), mobile contents toggle, Contact page and country flags on the map." },
    { d: "2026-06-01", t: "Final thoughts for Japan and Germany",
      n: "Closing sections written, including the Neo-Tokyo and Akira detour." },
    { d: "2026-08-27", t: "Google Analytics",
      n: "Visitor tracking switched on, now on every page." },
    { d: "2026-11-06", t: "Ireland published and posted",
      n: "The longest study yet (7,200 words) with a drone video banner and sharing previews." },
    { d: "2026-11-05", t: "Site clean-up",
      n: "Web-sized images only (originals moved out of the repo, which dropped from about 1 GB to 190 MB), alt text on every photo, Simple.css removed everywhere." },
    { d: "2026-12-03", t: "Prime residences map",
      n: "Unlisted map of 174 prime and super-prime schemes in 95 cities across 53 countries, with photos, aerial fallbacks and smooth zoom." },
  ],

  construction: [
    { t: "Korea", progress: 65,
      n: "Two drafts in progress (a national piece and a four-cities piece, about 9,000 words between them). Not yet committed. The live Korea page is still the old template and isn't on the map." },
    { t: "Prime residences map", progress: 80,
      n: "Live at /prime_database but unlisted. Still to do: more photos, and decide whether and where to link it from the site." },
    { t: "Site tidy-up", progress: 40,
      n: "Left over from the November review: sharing previews (only Ireland has them), duplicated CSS, a shared header across pages, and lowercase link names." },
    { t: "Italy and Hong Kong", progress: 15,
      n: "Early pages on the original layout. Hong Kong is missing most of its photos, so both stay hidden until they're rebuilt." },
  ],

  // Next steps: no particular order. tag picks the label colour (Video, Career, Site, Content, Project).
  nextSteps: [
    { t: "Video title banner for the front page", tag: "Video",
      n: "Swap the homepage photo carousel for a video banner, as on the Ireland page." },
    { t: "Film the introduction", tag: "Video", n: "" },
    { t: "Film one of the blogs", tag: "Video", n: "" },
    { t: "Career posts and write-up", tag: "Career",
      n: "Part of the career project." },
    { t: "Meeting with Charmin", tag: "Career",
      n: "For the career project." },
  ],

  priorities: [
    { t: "Finish and publish Korea", tag: "Content",
      n: "Merge the two drafts, move it onto the new template and make it clickable on the map." },
    { t: "Netherlands study", tag: "Content",
      n: "Idea to raise with Calcasa (Bas and Vince), alongside asking for a contact for their quarterly report." },
    { t: "Sharing previews on every page", tag: "Site",
      n: "Add description and Open Graph tags so LinkedIn posts show a picture, as Ireland already does." },
    { t: "Decide the prime map's place on the site", tag: "Project",
      n: "Keep it unlisted, link it from the homepage, or build it into the Registry." },
    { t: "Rebuild or retire Italy and Hong Kong", tag: "Content", n: "" },
    { t: "Finish the CSS clean-up", tag: "Site",
      n: "Remove duplicated rules and !important overrides, and share one header and side-nav." },
  ],
};
