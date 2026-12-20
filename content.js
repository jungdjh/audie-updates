// All words on the page live here. Edit this file, reload, done.
// Lines marked CHECK are guesses for David to confirm.
window.CONTENT = {
  brand: "Audie",
  download: "Download free",
  macZip: "https://github.com/jungdjh/audie-updates/releases/latest/download/Audie.zip",
  winExe: "https://github.com/jungdjh/audie-updates/releases/download/windows-beta/Audie-win-Setup.exe",

  hero: {
    eyebrow: "Audie",
    headline: ["Be present.", "Leave the rest to Claude."],
    button: "Download free",
    poster: "img/hero-poster.svg",   // still frame until the room video is ready
    video: ""                         // e.g. "img/hero.mp4"
  },

  values: {
    headline: ["Audie hears your meetings.", "So Claude knows them too."],
    wide:  { bold: "Gives Claude ears.", rest: "Audie writes down every meeting. Claude reads it when you ask.", img: "img/meeting.png", w: 2410, h: 1195, alt: "Audie's live transcript of a made-up meeting, each line with the speaker's name and color." },
    left:  { bold: "Never miss a word.", rest: "Who said what, with names.", img: "img/people-panel.png", w: 665, h: 360, alt: "Audie's Participants panel: Maya, Leo and Priya, each with a color and share of talk time." },
    right: { bold: "Audio never leaves your Mac.", rest: "Private by design.", big: ["On this Mac", "only."], bar: "img/recording-bar.png", barAlt: "Audie's recording bar: transcribing live, 10 lines, on this Mac only." }
  },

  // Fitness+ style: [bold, gray] pieces, in order.
  summary: [
    [["Zoom, Meet, Teams and FaceTime.", 1], [" No bot joins the call.", 0]],
    [["Live transcript", 1], [" while the meeting is still going, with ", 0], ["a color and name", 1], [" for each voice.", 0]],
    [["Ask Claude", 1], [" what was said, and get ", 0], ["the summary", 1], [" when it ends.", 0]],
    [["Free.", 1], [" No account, no Audie server.", 0]]
  ],

  demo: {
    headline: "See Audie in a meeting.",
    video: "media/audie-demo.mp4",
    caption: "77 seconds. A made-up meeting, recorded in Audie."
  },

  get: {
    headline: "Get Audie for free.",
    mac:  { label: "Mac", title: "Audie for Mac", body: "Apple silicon (M1 or later), macOS 14.2 or later, about 2 GB free.", button: "Download for Mac", note: "Version 0.5.65, 6.2 MB." },
    win:  { label: "Windows", title: "Audie for Windows", body: "Windows 10 or 11, 64-bit, with about 2 GB free. Early beta.", button: "Download for Windows", note: "Beta." }
  },

  faq: {
    headline: "Questions",
    items: [
      { q: "Where do recordings go?",
        a: "They stay on your Mac. Audio and transcripts never go to an Audie server. There isn't one. Claude reads a transcript only when you ask." },
      { q: "Do I need Claude?",
        a: "Audie records and transcribes on its own. Claude is how you ask about a meeting and get the summary. The Claude app and Claude Code read your meetings directly. With Claude on the web, Audie copies the transcript and you paste it in." },
      { q: "What does it cost?",
        a: "Nothing. Audie is free while it's tested with a small group." },
      { q: "Does it work with Zoom, Meet and Teams?",
        a: "Yes, and FaceTime too. Audie listens to what your Mac plays and to your microphone, so nobody new joins the meeting." },
      { q: "Do I need to tell people I'm recording?",
        a: "Yes. Many places require everyone's consent, and your workplace may have its own rules. Audie reminds you every time you start, unless you turn the reminder off." }
    ]
  },

  footer: [["Privacy and terms", "privacy.html"], ["Feedback", "feedback.html"]],
  fine: "Screens show made-up meetings. Audie is an independent project, not made by Anthropic. Claude is a trademark of Anthropic."
};
