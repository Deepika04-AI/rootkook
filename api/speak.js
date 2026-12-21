// Reads a question aloud with Sarvam AI text-to-speech, for Indian languages
// the visitor's device has no voice for. Needs SARVAM_API_KEY.
import { aiHandler, bad } from "../lib/http.js";
import { clip } from "../lib/prompts.js";
import { SARVAM_LANGS, hasTTS } from "../lib/tts.js";

const fail = (status, publicMessage, detail) => Object.assign(new Error(detail || publicMessage), { status, publicMessage });

export default aiHandler(async (body) => {
  if (!hasTTS()) throw fail(501, "Spoken questions in this language aren't set up on this site.");
  const text = clip(body.text, 1500).trim();
  if (!text) throw bad("Nothing to read aloud.");
  const code = SARVAM_LANGS[String(body.lang || "").trim()];
  if (!code) throw fail(422, "There's no spoken voice for this language yet, so the question shows as text.");

  const res = await fetch("https://api.sarvam.ai/text-to-speech", {
    method: "POST",
    headers: { "api-subscription-key": process.env.SARVAM_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      language_code: code,
      model: process.env.SARVAM_TTS_MODEL || "bulbul:v3",
      pace: 0.9,
      output_audio_codec: "mp3",
    }),
  });
  const data = await res.json().catch(() => ({}));
  const audio = Array.isArray(data.audios) ? data.audios.join("") : "";
  if (!res.ok || !audio) {
    const msg = data?.error?.message || data?.message || res.statusText;
    if (res.status === 429) throw fail(503, "The voice service is busy. The question is shown as text.", "sarvam 429: " + msg);
    throw fail(502, "Couldn't read this aloud. The question is shown as text.", `sarvam ${res.status}: ${msg}`);
  }
  return { audio, type: "audio/mpeg" };
});
