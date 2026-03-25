// Configurações da API
const apiKey = "";
const apiAddress = "https://api.groq.com/openai/v1/chat/completions";

// Elementos do DOM
const generateBtn = document.getElementById('generate_button');
const promptBox = document.getElementById('prompt_box');
const codeBox = document.getElementById('code_box');
const codePreview = document.getElementById('code_preview');
const codeResultDiv = document.getElementById
    ("code_result");
const toastBox = document.getElementById("toast_box");

const showToast = (message, type = "success") => {
    const toast = document.createElement("div");
    toast.classList.add("toast", type !== "success" ? type : null);

    const icon = document.createElement("img");
    icon.src =
        type === "success" ? "assets/success-icon.svg"
            : type === "alert" ? "assets/alert-icon.svg"
                : "assets/error-icon.svg"

    const text = document.createElement("span");
    text.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(text);

    toastBox.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/**
 * Formata o código para melhor visualização, adicionando quebras de linha e * indentação.
 * @param {String} code 
 * @returns {String} Código formatado
 */
const codeFormat = (code) => {
    return code
        .replace(/\s*\{\s*/g, " {\n  ")      // Adiciona quebra após {
        .replace(/\s*;\s*/g, ";\n  ")        // Adiciona quebra após ;
        .replace(/\s*\}\s*/g, "\n}\n\n")     // Adiciona quebra após }
        .replace(/\n\s*\n/g, "\n")           // Remove linhas vazias excessivas
        .trim();
}

/**
 * Exibe o código gerado ao usuário.
 * @param {String} code 
 */
const showCodeResult = (code) => {
    if (!codeResultDiv.offsetParent) // Verifica se o elemento não está visivel na tela.
        codeResultDiv.style.display = "flex";

    codeBox.textContent = code;
    codePreview.srcdoc = codeFormat(code);
}

/**
 * Gera o código CSS a partir do prompt do usuário, fazendo uma requisição à * API e exibindo o resultado.
 */
const generateCSS = async () => {
    let prompt = promptBox.value.trim();

    if (!prompt) {
        showToast("Nenhum prompt fornecido.", "alert");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Gerando código...";

    try {
        let response = await fetch(apiAddress, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                "messages": [
                    {
                        "role": "system",
                        "content": "You are an expert HTML5 and CSS3 code generator. Output ONLY the raw code requested. DO NOT provide explanations, greetings, or MARKDOWN code blocks like ```html. ALL user-facing text inside HTML tags (e.g., titles, labels, placeholders) MUST be in Portuguese (pt-BR)."
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                "model": "llama-3.3-70b-versatile"
            })
        })

        if (!response.ok) {
            if (response.status === 429) {
                throw new Error("Limite de requisições atingido.");
            } else if (response.status >= 500) {
                throw new Error("Erro no servidor da API.");
            } else {
                throw new Error("Erro desconhecido na comunicação com a IA.");
            }
        }

        let data = await response.json();
        let result = data.choices[0].message.content;

        showCodeResult(result);
        showToast("Sucesso!");
    } catch (error) {
        showToast(error.message || "Erro ao gerar código.", "error");
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = "Gerar CSS ⚡";
    }

}

// Adiciona o evento de clique ao botão para gerar o código CSS
generateBtn.addEventListener("click", generateCSS);

