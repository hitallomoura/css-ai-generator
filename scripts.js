// Configurações da API
const apiAddress = "/api/gerar";

// Elementos do DOM
const generateBtn = document.getElementById('generate_button');
const promptBox = document.getElementById('prompt_box');
const codeBox = document.getElementById('code_box');
const codePreview = document.getElementById('code_preview');
const codeResultDiv = document.getElementById
    ("code_result");
const toastBox = document.getElementById("toast_box");
const changeThemeBtn = document.getElementById("change_theme");

/**
 * Alterna entre os temas claro e escuro, atualizando a classe do body e o ícone do botão de troca de tema.
 */
const changeTheme = () => {
    document.body.classList.toggle("light_theme");
    let isLight = document.body.classList.contains("light_theme");
    changeThemeBtn.src = isLight ? "assets/moon-icon.svg" : "assets/sun-icon.svg";
}

/**
 * Exibe uma notificação (toast) para o usuário, com mensagens de sucesso, alerta ou erro.
 * @param {String} message 
 * @param {String} type 
 */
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
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: prompt
            })
        });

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

// Função para alternar entre temas claro e escuro
changeThemeBtn.addEventListener("click", changeTheme);