export default async function handler(req, res) {
    // Bloqueia qualquer requisição que não seja POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido.' });
    }

    try {
        // Pega o prompt que veio do front-end e a chave do arquivo .env
        const { prompt } = req.body;
        const apiKey = process.env.GROQ_API_KEY;

        // Faz a requisição para a IA
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                "messages": [
                    {
                        "role": "system",
                        "content": "You are an expert HTML5 and CSS3 code generator. Output ONLY the raw code requested. DO NOT provide explanations, greetings, or MARKDOWN code blocks like ```html. ALL user-facing text inside HTML tags MUST be in Portuguese (pt-BR)."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                "model": "llama-3.3-70b-versatile"
            })
        });

        const data = await response.json();

        // Repassa os erros da Groq para o front-end, se houver
        if (!response.ok) {
            return res.status(response.status).json(data);
        }

        // Devolve a resposta de sucesso para o seu front-end
        return res.status(200).json(data);

    } catch (error) {
        console.error("Erro no back-end:", error);
        return res.status(500).json({ error: "Erro interno no servidor." });
    }
}