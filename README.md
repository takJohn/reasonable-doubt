# Reasonable Doubt

£600 has disappeared from the cash office at Mercer Hall. Sam Bell admits walking down the corridor that evening. As one of five jurors, you have to decide what the evidence establishes about the missing money.

Reasonable Doubt is a short, text-driven jury game built with Three.js. Across the table sit Ruth, Leon, Mae and Idris. Each brings a different reading of the same six exhibits. You can ask what convinced someone, challenge an assumption or change your own mind. A juror can reconsider a detail before changing their vote.

![The four Mercer Hall jurors with their current votes above the conversation with Ruth](deliberation.jpg)

### Stage 2 · The Last Cue

On a theatre’s closing night, a fire alarm empties the house four seconds after the stage manager tells Robin Shaw, “Only haze.” Earlier that evening, Robin promised an ending the audience would remember—yet a dresser behind the curtain saw a grey wisp in the passage, and an envelope of folded paper birds turned up in Robin’s bag. Across the rainy jury room sit Ruth (returning from Mercer Hall with memories of your earlier sitting), Priya, Kit and Martin, weighing whether Robin knew the alarm was false or made an honest mistake.

![Stage 2 · The Last Cue — Ruth, Priya, Kit and Martin above the conversation with Priya](deliberation-stage2.jpg)

The jury room’s illustrated art style was inspired by Kevin Ngo’s [Last Lantern](https://github.com/kevintngo/last-lantern).

## How to play

1. Open **Evidence** to read the six exhibits and inspect the site **floorplan**. You can reopen the folder at any point during deliberation from the top of the panel.
2. Choose **Take your seat** and cast your initial vote. **Undecided** is a valid starting position, and you can update your own position at any time during the discussion.
3. Select a portrait to talk to that juror. Their nameplate shows their current vote, and you can also ask one juror to explain their view directly to another by naming them. Type a question and press **Enter** or choose **Speak** (**Shift+Enter** for a new line).
4. To bring evidence into the conversation, open an exhibit and choose **Cite in discussion**. You can **pair up to two exhibits side by side** to test contradictions or show how two records fit together.
5. How you argue matters as much as what you cite. You can ask what would change a juror’s mind, acknowledge their underlying concern, ask them to walk through how an event actually happened step by step, or bring up concessions won elsewhere at the table. Other jurors may interject—especially if someone changes their vote or misstates another juror’s position.
6. Use **Notes** to review concessions and vote shifts won so far (with one-click insertion into your reply) and to jot down private case notes. Use **Read transcript** to revisit the full conversation.
7. Choose **Call final vote** when you are ready. You can note your strongest remaining doubt or return to the discussion before casting your vote. A unanimous guilty or not guilty vote settles the case; a split decision or an undecided juror leaves the jury hung. The debrief compares your votes, revisits a key exchange, gives you space to reflect and lets you move straight on to **Stage 2 · The Last Cue**.

## Run locally

For live jury conversations, choose either launch command and run it from the project folder.

| AI model | Command | What you need | Open the game |
| --- | --- | --- | --- |
| Qwen4 on your computer | `npm run qwen` | LM Studio with `qwen4-35b-a3b` downloaded. No API key required. | <http://127.0.0.1:4175/> |
| GPT-5.4 via OpenAI | `npm run gpt54` | An OpenAI API key. Set `OPENAI_API_KEY` or paste the key at the hidden Terminal prompt. | <http://127.0.0.1:4174/> |

**Practice mode.** Download the repository and open `Reasonable-Doubt.html` in a modern browser. This self-contained Stage 1 edition uses authored replies and needs no server or API key (rebuild it anytime with `npm run build:standalone`). To play both Stage 1 and Stage 2 from source, use Node.js 22 or newer with npm, run `npm start` from the project directory and open <http://127.0.0.1:4173/>.

**Returning jurors & private local memory (Stage 2).** Finish the Mercer Hall case on the Node server and choose **Move on to Stage 2 · The Last Cue** from the debrief (or open `/stage2/` on the same server). Ruth returns for the second case and remembers earlier exchanges from your latest Stage 1 sitting, including personal conversations and small talk, and live AI receives selected excerpts when you speak to her. All memories stay strictly private and local on your machine under `~/.reasonable-doubt/memories` (outside the repository, never uploaded to GitHub, and completely offline when running with Qwen4), linked across sittings via a local browser cookie. To start with a clean slate, delete `~/.reasonable-doubt/memories`.

### Run with Qwen4 in LM Studio

Install [LM Studio](https://lmstudio.ai/) and download the `qwen4-35b-a3b` model for offline play. From the project folder on macOS or another system with zsh, run

```sh
npm run qwen
```

Once the server starts, open <http://127.0.0.1:4175/> (use `/stage2/` or `npm run stage2:qwen` for Stage 2). The launcher ([start-qwen.zsh](start-qwen.zsh)) automatically starts LM Studio’s local server on port `1234` and loads `qwen4-35b-a3b` at a `16384` context length if it is not already loaded. You can override defaults with `LLM_MODEL`, `LLM_BASE_URL`, or `LLM_CONTEXT_LENGTH`.

### Run with an OpenAI API key

From the project folder on macOS or another system with zsh, run

```sh
npm run gpt54
```

The launcher uses `OPENAI_API_KEY` if it is set. Otherwise, paste your API key at the hidden Terminal prompt and press Enter. Once the server starts, open <http://127.0.0.1:4174/>. Live mode sends the case and recent dialogue to GPT-5.4 through the local Node server and uses your OpenAI API credits. Keep your key out of the repository.

Press **Ctrl+C** in the terminal to stop the server.
