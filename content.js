// All words on the page live here. Edit this file, reload, done.
// Lines marked CHECK are guesses for David to confirm.
window.CONTENT = {
  brand: "Audie",
  download: "Download",
  macZip: "https://github.com/jungdjh/audie-updates/releases/latest/download/Audie.zip",
  winExe: "https://github.com/jungdjh/audie-updates/releases/download/windows-beta/Audie-win-Setup.exe",

  // links at the top of the page
  menu: [["How it works", "#how"], ["Watch", "#watch"], ["Questions", "#questions"], ["Privacy", "privacy.html"]],

  hero: {
    eyebrow: "Audie",
    headline: ["Be present.", "Leave the rest to Claude."],
    button: "Download",
    free: "A free meeting recorder for Mac and Windows",
    // wide screens get the desktop loop, tall screens (phones, tablets held upright) the phone loop
    desktop: { video: "media/audie-hero-desktop-v6.mp4", still: "img/audie-hero-desktop-still-v6.jpg" },
    phone:   { video: "media/audie-hero-phone-v6.mp4",   still: "img/audie-hero-phone-still-v6.jpg" }
  },

  demo: {
    headline: "See Audie in a meeting.",
    video: "media/audie-story-v4.mp4",
    poster: "img/story-poster-v4.jpg",
    caption: "41 seconds. A made-up meeting, recorded in Audie."
  },

  get: {
    headline: "Get Audie.",
    indie: "Now in early access. An independent project, not made by Anthropic.",
    mac:  { label: "Mac", title: "Audie for Mac", body: "Apple silicon (M1 or later), macOS 14.2 or later, about 2 GB of space.", button: "Download for Mac", note: "Version 0.5.69, 6.3 MB." },
    win:  { label: "Windows", title: "Audie for Windows", body: "Windows 10 or 11, 64-bit, with about 2 GB of space.", button: "Download for Windows", note: "Early beta." }
  },

  faq: {
    headline: "Questions",
    items: [
      { q: "Where do recordings go?",
        a: "Audio and transcripts stay on your computer. Audie has no server. When you ask Claude about a meeting, that transcript's text goes to Anthropic as part of your Claude chat." },
      { q: "Do I need Claude?",
        a: "Audie records and transcribes on its own. Claude is how you ask about a meeting and get the summary. The Claude app and Claude Code read your meetings directly. With Claude on the web, Audie copies the transcript and you paste it in." },
      { q: "What does it cost?",
        a: "Nothing during early access." },
      { q: "Which meeting apps does it work with?",
        a: "Audie records what your computer plays and your microphone, so it isn't tied to one meeting app. It's still being tested app by app." },
      { q: "Do I need to tell people I'm recording?",
        a: "Yes. Many places require everyone's consent, and your workplace may have its own rules. Audie reminds you every time you start, unless you turn the reminder off." }
    ]
  },

  footer: [["Privacy and terms", "privacy.html"], ["Feedback", "feedback.html"]],
  fine: "Screens show made-up meetings. Audie is an independent project, not made by Anthropic. Claude is a trademark of Anthropic."
};
