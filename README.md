# Reasonable Doubt

£600 has disappeared from the cash office at Mercer Hall. Sam Bell admits walking down the corridor that evening. As one of five jurors, you have to decide what the evidence establishes about the missing money.

Reasonable Doubt is a short, text-driven jury game built with Three.js. Across the table sit Ruth, Leon, Mae and Idris. Each brings a different reading of the same six exhibits. You can ask what convinced someone, challenge an assumption or change your own mind. A juror can reconsider a detail before changing their vote.

![The four Mercer Hall jurors with their current votes above the conversation with Ruth](deliberation.jpg)

The jury room’s illustrated art style was inspired by Kevin Ngo’s [Last Lantern](https://github.com/kevintngo/last-lantern).

## How to play

1. Open **Evidence** to read the witness statement, badge log, uniform register, testimony, cash record and timeline. You can reopen the folder throughout the case.
2. Choose **Take your seat** and cast your initial vote. **Undecided** is a valid starting position.
3. Select a portrait to talk to that juror. Their nameplate shows their current vote. Type a question and press **Enter** or choose **Speak**. Use **Shift+Enter** for a new line.
4. To bring an exhibit into the conversation, open it and choose **Cite in discussion**, then explain why it matters. Another juror may interject. **Read transcript** lets you revisit what everyone said.
5. Choose **Call final vote** when you are ready. You can return to the discussion before casting your vote. A unanimous guilty or not guilty vote settles the case. A split decision or an undecided juror leaves the jury hung. The debrief revisits your opening vote and use of evidence.

## Run locally

**Practice mode.** Download the repository and open `Reasonable-Doubt.html` in a modern browser. This self-contained edition uses authored replies and needs no API key. To run the source version, use Node.js 22 or newer with npm, run `npm start` from the project directory and open <http://127.0.0.1:4173/>.

**Live AI conversations.** On macOS or another system with zsh, run `npm run gpt54` and open <http://127.0.0.1:4174/>. The launcher uses your `OPENAI_API_KEY` environment variable or prompts privately for the key. Live mode sends the case and recent dialogue to GPT-5.4 through the local Node server and uses your OpenAI API credits. Keep your key out of the repository.

Press **Ctrl+C** in the terminal to stop the server.
