// Design Projects reel: slides 3 to 20 from the brief, in order.
// `set` marks a multi-page project: hovering shows the "explore" cursor and clicking opens a bento grid.
// Reel images (/work) are the originals scaled to at most 2560px; the bento grid shows /work/full,
// which keeps every original at its full Drive resolution with nothing cropped.
// Titles come from the brief; descriptions and subtitles from the text on Raunak's own slides.
// Slides 8, 9, 19 and 20 have no name anywhere in the brief or on the images, so they are left
// untitled on purpose. Fill in `title` when Raunak sends the names. Slide 10's name is the
// wordmark printed on the logo itself.
const w = (f) => `/work/${f}`;
const full = (f) => `/work/full/${f}`;

export const WORKS = [
  {
    id: "allways", slide: 3, title: "ALLWAYS", kind: "A park to wander, discover, & connect", src: w("allways-hero.jpg"),
    blurb: "Rather than dividing the park into fixed zones, I imagined it as a series of connected centers. Each center takes a different shape depending on what the community wants to do there. The idea is that the park does not decide how a space should be used. The community helps shape what it becomes.",
    set: [
      { src: full("allways-hero.jpg") },
      { src: full("allways-2.jpg") },
      { src: full("allways-3.jpg") },
      { src: full("allways-4.jpg") },
      { src: full("allways-5.jpg") },
    ],
  },
  {
    id: "glubi", slide: 6, title: "glubi", kind: "CGM comfort accessories", src: w("glubi-hero.jpg"),
    blurb: "Glubi is a child-friendly add-on that fits onto Continuous Glucose Monitoring (CGM) applicators, designed to reduce pain, needle fear and anxiety during sensor application. It combines playful silicone animal moulds for distraction with Gate Control Therapy using cooling and vibration to reduce the sensation of pain before the CGM is applied.",
    set: [
      { src: full("glubi-hero.jpg") },
      { src: full("glubi-2.jpg") },
      { src: full("glubi-3.jpg") },
      { src: full("glubi-4.jpg") },
      { src: full("glubi-5.jpg") },
    ],
  },
  { id: "s8", slide: 8, title: "", kind: "", src: w("slide8.jpg") },
  { id: "s9", slide: 9, title: "", kind: "", src: w("slide9.jpg") },
  { id: "s10", slide: 10, title: "spectra art", kind: "", src: w("slide10.jpg") },
  {
    id: "iifa", slide: 11, title: "IIFA Awards", kind: "", src: w("iifa-hero.jpg"),
    set: [
      { src: full("iifa-hero.jpg") },
      { src: full("iifa-lounge.jpg") },
      { video: w("iifa-stage.mp4"), poster: w("iifa-stage-poster.jpg") },
    ],
  },
  {
    id: "telescope", slide: 13, title: "Telescope", kind: "Flashcards are telescopes to new concepts", src: w("telescope-hero.jpg"),
    blurb: "Personalized learning through AI-Powered study flashcards just for you.",
    set: [
      { src: full("telescope-hero.jpg") },
      { src: full("telescope-generate.jpg") },
      { src: full("telescope-dashboard.jpg") },
      { src: full("telescope-deck.jpg") },
    ],
  },
  {
    id: "terrium", slide: 15, title: "Terrium", kind: "Renders & Sketches", src: w("terrium-hero.jpg"),
    set: [
      { src: full("terrium-hero.jpg") },
      { src: full("terrium-top.jpg") },
      { src: full("terrium-interior.jpg") },
      { src: full("terrium-sketches.jpg") },
    ],
  },
  { id: "s19", slide: 19, title: "", kind: "", src: w("slide19.jpg") },
  { id: "s20", slide: 20, title: "", kind: "", src: w("slide20.jpg") },
];
