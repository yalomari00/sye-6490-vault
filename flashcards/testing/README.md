# Manual UI test

Use this guide to test the flashcard app by hand. Each test takes 1 to 3 minutes.
Do not test every button. Do the main tasks like a normal student.

App: https://ai-flashcards-umber.vercel.app

## Before you start

1. Make an account in the app (email and password).
2. Get one API key: Claude, ChatGPT or Gemini. (A Jev key is optional.)
3. Get a short chapter file (10 to 30 pages): PDF, Word (DOCX), TXT or MD. A short file costs less.

## Tests

| # | Do this | Expected result |
|---|---|---|
| 1 | Open **Settings**. Choose your AI. Add your API key. Select **Save settings**. | The app says: "The key works." |
| 2 | Select **New deck from a file**. Upload your file. Try one PDF and one DOCX, TXT or MD file. | After 1 to 3 minutes, the deck shows cards to check. |
| 3 | Select **Check … new cards**. Edit 1 card. Delete 1 card. Select **Approve all**. | Your changes stay. The deck shows the approved cards. |
| 4 | Select **Study**. Answer 1 written card and 2 quick cards (true/false, multiple choice). | Each answer gets a grade and a short explanation. **Show page … of the chapter** shows the chapter page. |
| 5 | Give a bad answer to a written card. Select **I think this grade is wrong** and give a reason. | The app shows a decision and the reason for it. |
| 6 | In **Study**, select **Later** (or swipe left on a phone). Write half an answer. Go to **Settings**. Come back to **Study**. | The app continues on the same card. Your half answer is still there. |
| 7 | Open **Weak topics**. | You see a bar for each topic. A topic under 70% is red. |
| 8 | Open **Teach it back**. Choose a topic. Send 2 or 3 messages. Select **Finish and get feedback**. | The student asks questions. The feedback lists what you explained well and what you missed. |
| 9 | Open **Boss battle**. Play one full battle. | Correct answers lower the boss health. Wrong answers cost a life. You get a result at the end. |
| 10 | Do tests 4 and 6 again on your phone. | All text and buttons fit on the screen. Swipe works. |

## Report your results

1. Copy `testing/results/_TEMPLATE.md`.
2. Give the copy the name `YYYY-MM-DD-yourname.md`, for example `2026-12-02-sara.md`.
3. Fill it in. Put screenshots in `testing/results/images/`.
4. Commit and push.

You can tell your AI: "Copy flashcards/testing/results/_TEMPLATE.md to flashcards/testing/results/2026-12-02-sara.md.
Fill it in with these notes: … Then commit and push."

Do not write an API key or a password in the report.
