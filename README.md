# ⚡ Gerador de CSS com IA

Um gerador interativo de código HTML e CSS alimentado por Inteligência Artificial (LLaMA 3). Descreva o elemento que você imagina em linguagem natural e receba o código limpo e formatado na hora.

🟢 **Live Demo:** [Clique aqui para testar a aplicação](https://css-ai-generator.vercel.app/)

![Gerador de CSS com IA](.github/preview.png)

## 🎯 O Projeto
Este projeto foi desenvolvido para consolidar conhecimentos avançados em consumo de APIs assíncronas e  manipulação de DOM.

O foco principal foi entender o processo de integração de IA em um site. O projeto conta com tratamento completo de resiliência, feedback visual dinâmico (Toasts customizados) e, fundamentalmente, proteção de credenciais no lado do servidor utilizando o padrão BFF (Backend for Frontend).

## 🛠️ Tecnologias Utilizadas
* **Front-end:** HTML5, CSS3, JavaScript (Vanilla).
* **Back-end / Infraestrutura:** Node.js, Vercel Serverless Functions.
* **IA:** LLaMA 3 70B (via API Groq).

## ✨ Destaques Técnicos & Estudo de Caso

Para garantir segurança e performance, os seguintes desafios arquiteturais foram resolvidos:

1. **Segurança Zero-Trust (Serverless API):** A chave da API da IA não é exposta no navegador do usuário. O front-end se comunica com uma rota Serverless (`/api/gerar.js`) na Vercel, que atua como um proxy seguro, injeta a credencial criptografada e realiza a requisição real, blindando o projeto contra ataques de raspagem de chaves.
2. **Resiliência e Tratamento de Erros:** Implementação de blocos `try/catch` robustos no client-side para interceptar falhas de rede e timeouts. O sistema avalia códigos de status HTTP (ex: `429 Too Many Requests` ou `500 Internal Server Error`) e impede que a aplicação quebre silenciosamente.
3. **UI/UX e Controle de Estado:** Gerenciamento assíncrono do estado dos botões (`disabled` / *loading*) para evitar requisições duplicadas. Criação de um sistema de notificações em tela (Toasts) feito 100% em JS puro, sem dependência de bibliotecas externas.

## 🚀 Como rodar o projeto localmente

Como o projeto utiliza **Vercel Serverless Functions** para proteger a chave da API, não é possível rodá-lo usando servidores estáticos comuns (como o Live Server). É necessário simular o ambiente da Vercel.

1. Clone este repositório:
    ```bash
    git clone https://github.com/hitallomoura/css-ai-generator.git
    ```

2. Instale o Vercel CLI (caso não tenha):
    ```bash
    npm i -g vercel
    ```

3. Crie um arquivo .env na raiz do projeto e insira sua chave da API da Groq:
    ```bash
    GROQ_API_KEY=sua_chave_aqui
    ```

4. Inicie o ambiente de desenvolvimento local da Vercel:
    ```bash
    npx vercel dev
    ```

5. Acesse http://localhost:3000 no seu navegador.