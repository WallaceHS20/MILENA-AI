# 👩 Milena AI - Your AI Language Partner

Um aplicativo Full-Stack de chat interativo projetado para ajudar usuários a praticar conversação em Inglês, simulando uma experiência de aplicativo de mensagens (estilo WhatsApp Web). O grande diferencial é o suporte nativo a mensagens de voz e texto, com um modelo de Inteligência Artificial rodando 100% localmente.

## 🎯 Objetivo do Projeto
O objetivo principal é criar um ambiente seguro e amigável para treinar inglês. A "Milena AI" possui uma persona configurada via *System Prompt* para ser um parceiro de conversa entusiasmado, responder de forma concisa, usar emojis e sempre manter a conversa fluindo com perguntas de volta.

## 🛠️ Tecnologias Utilizadas

**Front-end:**
* **React + TypeScript:** Tipagem rigorosa espelhando as requisições do back-end.
* **Material-UI (MUI):** Componentes responsivos, temas (Dark/Light Mode), animações e transições.
* **Web Speech API:** Utilizada de forma nativa para *Speech-to-Text* (ditado do usuário) e *Text-to-Speech* (síntese de voz da Milena AI).
* **react-speech-recognition:** Hook inteligente para gerenciar o estado do microfone.

**Back-end:**
* **Python + FastAPI:** Servidor assíncrono e ultra-rápido.
* **Pydantic:** Validação de payload idêntica às interfaces do TypeScript.
* **PyTorch & Hugging Face Transformers:** Motor para rodar a IA.
* **TinyLlama (1.1B):** Large Language Model leve e otimizado para rodar localmente.

---

## 🧠 Como funciona o fluxo da IA?
A arquitetura foi pensada para economizar processamento do servidor e maximizar a fluidez:
1. **Captura:** O usuário fala pelo microfone. O próprio navegador transforma o áudio em texto (economizando banda e processamento pesado no Back-end).
2. **Envio:** O Front-end envia um JSON tipado (`ISendMessageParams`) contendo o texto, a flag de voz (`type_message`) e a hora exata.
3. **Injeção de Contexto:** O FastAPI recebe o texto e concatena com a memória do chat e o *System Prompt*, forçando a IA a agir como a "Milena AI".
4. **Geração (Otimizada):** O TinyLlama gera a resposta rodando em precisão reduzida (`float16`) para maior velocidade.
5. **A Guilhotina (Filtro de Alucinação):** Modelos pequenos tendem a alucinar e simular a resposta do próprio usuário. O Python aplica um filtro implacável cortando a string assim que detecta qualquer desvio de persona.
6. **Resposta e Síntese:** O Back-end devolve a string limpa. O Front-end desenha o balão na tela e, se for uma mensagem de áudio, o navegador faz a leitura da resposta em voz alta com sotaque americano.

---

## 🚀 Como rodar o projeto localmente

### 1. Back-end (A IA)
Certifique-se de ter o **Python** instalado na sua máquina.

**No Windows:**
```bash
# Entre na pasta do backend
cd backend

# Crie e ative o ambiente virtual
python -m venv venv
venv\Scripts\activate

# Instale as dependências
pip install fastapi uvicorn torch transformers peft pydantic

# Inicie o servidor
python api.py
```

**No Linux / macOS:**
```bash
# Entre na pasta do backend
cd backend

# Crie e ative o ambiente virtual
python3 -m venv venv
source venv/bin/activate

# Instale as dependências
pip install fastapi uvicorn torch transformers peft pydantic

# Inicie o servidor
python3 api.py
```
*(Aguarde a mensagem "✅ API Pronta! Aguardando conexões..." aparecer no seu terminal antes de iniciar o Front-end).*

---

### 2. Front-end (A Interface)
Certifique-se de ter o **Node.js** instalado na sua máquina.

**Windows, Linux e macOS:**
```bash
# Abra um novo terminal e entre na pasta do frontend
cd frontend

# Instale as dependências do Node
npm install

# Rode o servidor de desenvolvimento
npm run dev
```
*(Abra o link gerado no terminal, geralmente `http://localhost:5173`, no seu navegador. Clique no ícone do microfone, diga "Hello" e comece a treinar!)*

---

**BY WALLACE-THE-LAST-FRONT-END-MAN AND GOOGLE GEMINI AI EXTERMINATOR 3.0 MILLENIUM** 🦾