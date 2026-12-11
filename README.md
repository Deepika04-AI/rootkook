# RootKook

**Preserve an elder's heritage recipes, and the stories behind them, before they're lost.**

🌐 **Live:** [rootkook.vercel.app](https://rootkook.vercel.app)

RootKook is a multilingual voice AI that interviews a grandparent in their own language, one question at a time, and turns the conversation into a recipe card the family can actually cook from. It keeps the elder's own words and measures ("a fistful", "till it smells nutty"), flags anything unclear instead of guessing, and guides the family through cooking it together.

Built by Team Cosmo, NYU Tandon.

---

## Features

| | |
|---|---|
| **Voice interview in 37 languages** | Questions are asked aloud in the elder's language, with an optional English line for younger family members. Answers can be spoken or typed. |
| **Recipe card** | An interview, a pasted transcript or a photo of a handwritten card becomes a structured card: the elder's measures plus approximate standard ones, doneness cues, swaps for families abroad, and the story in the elder's voice. |
| **Still to ask** | Unclear details become a short list of follow-up questions. The family adds the answers and the card is rewritten. |
| **Cook along** | Large-text steps, built-in timers and age-appropriate jobs for children. |
| **Ask the recipe** | Questions while cooking, answered in the spirit of the elder's method. |
| **Cookbook** | Saved privately in the browser, with backup, restore and printable keepsakes. |
| **Community table** | Families can share a recipe with the elder's consent. Every submission is reviewed before it goes public. |

---

## Tech stack

| Layer | Technology |
|---|---|
| Front end | Vanilla HTML, CSS and JavaScript (no framework, no build step) |
| Voice | Web Speech API: browser speech recognition and speech synthesis |
| Back end | Node.js serverless functions on Vercel (zero npm dependencies) |
| AI | Anthropic Claude API: Haiku for live conversation, Sonnet for cards and photo reading |
| Storage | Browser localStorage for private recipes; Upstash Redis for shared recipes, rate limits and moderation |
| Hosting | Vercel |

---

## Architecture

```
Browser (public/)                     Vercel functions (api/)            Services
─────────────────                     ───────────────────────            ────────
index.html + app.js  ──── JSON ────▶  opener     ─┐
  voice in/out                        interview  ─┼─ Haiku ──────────▶  Anthropic
  cookbook (localStorage)             ask        ─┘                     Claude API
                                      card       ─┬─ Sonnet ─────────▶
                                      gaps       ─┘
admin.html  ─────────────────────▶    community, admin  ─────────────▶  Upstash Redis
                                      config
                                          │
                                      lib/  prompts · Claude client · rate limiting · store
```

The API key and every prompt live on the server. The browser only sends the interview content, never instructions, so the endpoints can do RootKook's jobs and nothing else.

### Model routing

| Task | Model | Why |
|---|---|---|
| Opening question, interview turns, cooking Q&A | Claude Haiku | Fast and low cost for frequent, short replies |
| Recipe card, gap updates, photo of a handwritten card | Claude Sonnet | Higher quality for long structured JSON output and vision |

Models are set through configuration, so they can be changed without a code change.

---

## Safety, cost and privacy

- **Grounded output.** Prompts instruct the model to use only what the elder said. Anything uncertain goes to "Still to ask" instead of being invented.
- **Rate limiting.** Each visitor is limited per hour, with an optional site-wide daily cap. If Redis is unavailable, an in-memory fallback keeps limits in place.
- **Token caps** on every call, and conversation history is trimmed before it is sent.
- **Human in the loop.** Shared recipes enter a moderation queue and appear only after approval.
- **Privacy by design.** Recipes stay on the family's device. Text and photos are sent to Anthropic only to produce a card or an answer. Nothing is stored on the server unless the family chooses to share it.
- **Child safety.** Children's tasks avoid knives for under-12s and anything involving hot oil, and assume an adult is present.

---

## Browser support

Spoken answers use the browser's built-in speech recognition, available in Chrome, Edge and Safari. In other browsers, and for languages without an installed voice, RootKook falls back to typed answers and on-screen questions.

---

## Roadmap

- Phone-call version so elders without smartphones can take part
- Automated tests and an evaluation set for card accuracy
- Streaming replies for faster spoken conversation
- Usage and cost monitoring

