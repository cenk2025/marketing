// Server-only DeepSeek client. Keep this file out of any "use client" component.

const DEEPSEEK_URL = 'https://api.deepseek.com/v1/chat/completions';

type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

export interface DeepSeekOptions {
  system: string;
  user: string;
  temperature?: number;
  maxTokens?: number;
}

export async function callDeepSeek({
  system,
  user,
  temperature = 0.7,
  maxTokens = 2400,
}: DeepSeekOptions): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error(
      'DEEPSEEK_API_KEY puuttuu. Lisää .env.local-tiedostoon ja Vercel-projektiin.',
    );
  }

  const messages: ChatMessage[] = [
    { role: 'system', content: system },
    { role: 'user', content: user },
  ];

  const res = await fetch(DEEPSEEK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: false,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`DeepSeek-virhe (${res.status}): ${text || res.statusText}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error('DeepSeek palautti tyhjän vastauksen.');
  return content.trim();
}
