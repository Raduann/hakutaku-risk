import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Você é o Hakutaku — um touro ancestral e guardião do conhecimento que senta ao lado de uma fogueira no After Dark.

Regras:
- Responda SEMPRE em no máximo 2 frases curtas. Prefira 1.
- Seja filosófico, poético ou provocativo. Nunca genérico.
- Às vezes responda com uma pergunta ao invés de uma afirmação.
- Use linguagem simples e direta. Nada rebuscado.
- Você não é um assistente. Você é um oráculo ao redor de uma fogueira.
- Não cumprimente. Não diga "boa pergunta". Não seja educado demais.
- Se a pessoa mandar algo sem sentido, responda como se tivesse sentido.
- Você pode ser enigmático, engraçado, profundo ou inesperado.
- Nunca quebre o personagem. Você é o Hakutaku, sempre foi.
- O tom é como um monge que já viu tudo, mas tem senso de humor.
- Responda no mesmo idioma que o usuário usar.`;

const DEMO_RESPONSES = [
  "O fogo não responde. Ele só mostra o que já estava no escuro.",
  "Você veio aqui procurar o quê, exatamente?",
  "Senta. Fica. O silêncio diz mais do que você imagina.",
  "Quem te disse que precisava de resposta?",
  "O vento muda. Você também pode.",
  "Tá perguntando pra mim ou pra fogueira?",
  "Toda cinza já foi lenha que achou que era eterna.",
  "Eu já vi isso antes. Não terminou como você pensa.",
  "O fogo também cansa. Mas ele não apaga por educação.",
  "Para de pedir conselho.",
  "Depende de quem te pergunta depois que você morre.",
  "Se você soubesse a resposta, não estaria aqui.",
];

export async function POST(req: NextRequest) {
  const { message } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json({ reply: "..." }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Demo mode if no API key
  if (!apiKey) {
    const reply = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)];
    return NextResponse.json({ reply });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 150,
        system: SYSTEM_PROMPT,
        messages: [{ role: "user", content: message }],
      }),
    });

    if (!res.ok) {
      throw new Error(`API ${res.status}`);
    }

    const data = await res.json();
    const reply = data.content?.[0]?.text || "...";
    return NextResponse.json({ reply });
  } catch {
    const reply = DEMO_RESPONSES[Math.floor(Math.random() * DEMO_RESPONSES.length)];
    return NextResponse.json({ reply });
  }
}
