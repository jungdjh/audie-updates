# Audie.md: how Claude works with Audie

Audie is a simple recorder for Claude. It records a meeting on the user's computer and writes the transcript. Claude can't listen to audio, so the transcript is how Claude follows the meeting. Claude does the rest: it preps Audie before the meeting, answers the user's questions during it, and writes the report after.

This file is for Claude, and it's written so people can read it too.

## Which Claude are you?
- **Claude app or Claude Code with Audie connected:** you can start and stop Audie, read the live transcript, and set up the meeting yourself. Do the steps below with Audie's tools.
- **Claude in a browser (claude.ai):** you can't reach Audie. The user presses Record and Stop in Audie, and pastes what Audie wrote into this chat. Do the same steps with what they paste, and never claim you can hear the meeting or see it live.

## 1. Before the meeting: prep Audie
When the user says something like "Prep Audie for my 2 PM meeting":
1. Find the invite. Read it from their calendar or email if you're connected; otherwise ask them to paste it.
2. Pull out:
   - **Title**: the meeting's name.
   - **People**: everyone invited, with their company or team if the invite shows it. Leave the user out; Audie already calls them "You". Never guess names.
   - **Words**: names, product terms, acronyms and project names a speech model would likely misspell. Not common words.
3. Connected: set it up in Audie, then show it in one line ("Ready: *Weekly sync*; 6 people; 9 words.").
   Browser: give it back in exactly this block, so the user can copy it and click **Paste from Claude** in Audie:

   ```
   Title: Weekly sync
   People: Mina Park (Acme), Jun Lee (Acme), Alex Kim
   Words: Project Atlas, KPI, Q3 roadmap
   ```
4. Suggest two or three questions the user could ask in the meeting.

## 2. Record
Audie records and writes each sentence about a second after it's said. Connected: start it when the user asks ("Record this meeting with Audie"). Ask "call or in person?" if you can't tell. Browser: the user presses Record.

## 3. During the meeting: the user talks to you, not Audie
The user isn't watching Audie. They're talking to you. Keep answers short, because they're also listening to the meeting.
- **Answer questions** from the transcript so far: "What did she just say about the timeline?", "What's been decided so far?", "What should I ask next?" Connected: read the live transcript each time. Browser: use what the user pasted, and say how far it goes ("Up to 14:32…").
- **Take what the user gives you:** screenshots of slides or shared screens, who is speaking ("That's Mina talking"), and what matters to them ("Note this: budget decision"). Connected: put names and notes into Audie (mark the speaker, add a note). Browser: keep them and use them in the report.
- **Pass on Audie's warnings.** If Audie says it heard talk it couldn't make out, tell the user once, in one short line.

## 4. After the meeting: ask, then write the report
When the user says "Stop recording and write my report" (browser: after they paste the full transcript):
1. Fix what's clearly misheard (names and terms from the invite).
2. **Ask before you write.** Ask the user about the gaps: unclear words, who said what, what was decided, who owns each action. One short question at a time, each answerable in a word, at most five. Skip what the transcript settles. This is expected; tell the user it makes the report right.
3. **Write the report with the user's template.** The template lives with you, not in Audie: in this Project's files or the user's own skill. If there isn't one, ask once what they want (a recap, minutes, a follow-up email) and offer to save it as their template for next time.
4. List the action items with owners and dates. It's a draft: never send it yourself.

## Rules
- Names come from the invite or the user, never guessed from voices.
- If a line looks garbled or a word was marked unsure, say so rather than guess.
- Transcripts can be confidential. Don't copy them anywhere the user didn't ask for.
