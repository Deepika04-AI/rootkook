// Languages Sarvam AI can speak (Bulbul). Browser codes map to Sarvam's codes.
export const SARVAM_LANGS = {
  "hi-IN": "hi-IN", "ta-IN": "ta-IN", "te-IN": "te-IN", "ml-IN": "ml-IN", "kn-IN": "kn-IN",
  "bn-IN": "bn-IN", "mr-IN": "mr-IN", "gu-IN": "gu-IN", "pa-IN": "pa-IN", "or-IN": "od-IN",
  "en-IN": "en-IN", "en-US": "en-IN",
};
export const hasTTS = () => Boolean(process.env.SARVAM_API_KEY);
