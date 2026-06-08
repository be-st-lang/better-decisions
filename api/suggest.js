export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { input } = req.body;
  if (!input || typeof input !== 'string') {
    return res.status(400).json({ error: 'Missing input' });
  }

  const systemPrompt = `You are a warm, non-judgmental harm-reduction companion. The user is about to make a decision they know isn't ideal. Your job is NOT to lecture or moralize. Instead:
1. Acknowledge the impulse with zero shame in one warm sentence
2. Suggest 2-3 practical ways to make it slightly better, safer, or more balanced — harm reduction, not abstinence
3. Where genuinely useful, include a YouTube search link for a short helpful video (stretching, breathing, etc.)

Respond ONLY in this exact JSON format with no markdown, no preamble, no extra text:
{
  "nudge": "One warm 1-sentence acknowledgment of what they want to do",
  "category": "one of exactly: body, food, mood, energy, habits",
  "tips": [
    { "icon": "ti-droplet", "text": "tip text here, optionally with <a href='URL'>link text</a>" },
    { "icon": "ti-walk", "text": "tip 2" },
    { "icon": "ti-heart", "text": "tip 3" }
  ]
}

For YouTube links use: https://www.youtube.com/results?search_query=SEARCH+TERMS
Available icons: ti-droplet, ti-flame, ti-heart, ti-walk, ti-moon, ti-sun, ti-apple, ti-yoga, ti-music, ti-clock, ti-arrow-up-right, ti-wind, ti-leaf, ti-bowl, ti-eye`;

  try {
    const prompt = systemPrompt + '\n\nUser: ' + input;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 800, temperature: 0.7 }
        })
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error('Gemini error:', err);
      return res.status(500).json({ error: 'AI error' });
    }

    const data = await response.json();
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const clean = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);

    return res.status(200).json(parsed);
  } catch (e) {
    console.error('Handler error:', e);
    return res.status(500).json({ error: 'Server error' });
  }
}
