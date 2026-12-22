// All words on the page live here. Edit this file, reload, done.
// Lines marked CHECK are guesses for David to confirm.
window.CONTENT = {
  brand: "Audie",
  download: "Download",
  macZip: "https://github.com/jungdjh/audie-updates/releases/latest/download/Audie.zip",
  winExe: "https://github.com/jungdjh/audie-updates/releases/download/windows-beta/Audie-win-Setup.exe",

  hero: {
    eyebrow: "Audie",
    headline: ["Be present.", "Leave the rest to Claude."],
    button: "Download",
    free: "Free for Mac and Windows",
    // wide screens get the desktop loop, tall screens (phones, tablets held upright) the phone loop
    desktop: { video: "media/audie-hero-desktop-v2.mp4", still: "img/audie-hero-desktop-still-v2.jpg" },
    phone:   { video: "media/audie-hero-phone-v2.mp4",   still: "img/audie-hero-phone-still-v2.jpg" }
  },

  values: {
    headline: ["Take Claude to every meeting."],
    wide:  { bold: "You talk. Audie writes it down.", rest: "Start it when the meeting starts. Claude reads it when you ask.", img: "img/transcript.png", w: 1300, h: 950, phone: { img: "img/transcript-phone.png", w: 700, h: 184 }, alt: "Audie's live transcript of a made-up meeting, each line with the speaker's name and color." },
    left:  { bold: "Never miss a word.", rest: "Who said what, with names.", img: "img/people-panel.png", w: 665, h: 360, alt: "Audie's Participants panel: Maya, Leo and Priya, each with a color and share of talk time." },
    right: { bold: "Ask Claude mid-meeting.", rest: "The answer shows only on your screen.", img: "img/ask-claude.png", w: 880, h: 660, alt: "Claude, asked \"What did Leo say about the date?\", answers: Leo said launch is on the 12th. Screenshots are due Friday." }
  },

  // Fitness+ style: [bold, gray] pieces, in order.
  summary: [
    [["Works in any call, or in person.", 1], [" Zoom, Meet, Teams and FaceTime.", 0]],
    [["Live transcript", 1], [" while the meeting is still going, with ", 0], ["a color and name", 1], [" for each voice.", 0]],
    [["Ask Claude", 1], [" what was said, and get ", 0], ["the summary", 1], [" when it ends.", 0]],
    [["No account.", 1], [" No Audie server.", 0]]
  ],

  demo: {
    headline: "See Audie in a meeting.",
    video: "media/audie-story.mp4",
    poster: "img/story-poster.jpg",
    caption: "41 seconds. A made-up meeting, recorded in Audie."
  },

  get: {
    headline: "Get Audie.",
    indie: "An independent project. Not made by Anthropic.",
    mac:  { label: "Mac", title: "Audie for Mac", body: "Apple silicon (M1 or later), macOS 14.2 or later, about 2 GB of space.", button: "Download for Mac", note: "Version 0.5.66, 6.2 MB." },
    win:  { label: "Windows", title: "Audie for Windows", body: "Windows 10 or 11, 64-bit, with about 2 GB of space.", button: "Download for Windows", note: "Early beta." }
  },

  faq: {
    headline: "Questions",
    items: [
      { q: "Where do recordings go?",
        a: "They stay on your computer. Audio and transcripts never go to an Audie server. There isn't one. Claude reads a transcript only when you ask." },
      { q: "Do I need Claude?",
        a: "Audie records and transcribes on its own. Claude is how you ask about a meeting and get the summary. The Claude app and Claude Code read your meetings directly. With Claude on the web, Audie copies the transcript and you paste it in." },
      { q: "What does it cost?",
        a: "Nothing, while Audie is tested with a small group." },
      { q: "Does it work with Zoom, Meet and Teams?",
        a: "Yes, and FaceTime on a Mac. Audie listens to what your computer plays and to your microphone. It works in any call, or in person." },
      { q: "Do I need to tell people I'm recording?",
        a: "Yes. Many places require everyone's consent, and your workplace may have its own rules. Audie reminds you every time you start, unless you turn the reminder off." }
    ]
  },

  footer: [["Privacy and terms", "privacy.html"], ["Feedback", "feedback.html"]],
  fine: "Screens show made-up meetings. Audie is an independent project, not made by Anthropic. Claude is a trademark of Anthropic."
};
