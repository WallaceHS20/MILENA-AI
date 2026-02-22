from fastapi import FastAPI
from pydantic import BaseModel
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import PeftModel
from fastapi.middleware.cors import CORSMiddleware
import time
from datetime import datetime
import uvicorn # Adicionado para rodar com python api.py se quiser

print("⏳ Ligando o servidor e carregando a IA...")

# ==========================================
# 1. CARREGAMENTO DO MODELO (OTIMIZADO 🚀)
# ==========================================
modelo_base = "TinyLlama/TinyLlama-1.1B-Chat-v1.0"
tokenizer = AutoTokenizer.from_pretrained(modelo_base)

# Usando float16 para ficar mais rápido e leve!
modelo = AutoModelForCausalLM.from_pretrained(
    modelo_base, 
    torch_dtype=torch.float16, 
    device_map="auto"
)

caminho_do_seu_modelo = "./" 
modelo = PeftModel.from_pretrained(modelo, caminho_do_seu_modelo)

# ==========================================
# 2. CONFIGURAÇÃO DA API
# ==========================================
app = FastAPI(title="English Buddy API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================
# 3. INTERFACES ESPELHADAS DO TYPESCRIPT
# ==========================================
class SenderKey:
    USER = 1
    BUDDY = 2

# NOVO ENUM: Tipo de Mensagem
class TypeMessageKey:
    TEXT = 1
    VOICE = 2

# Pydantic agora exige o type_message
class ISendMessageParams(BaseModel):
    id: int
    text: str
    time: str
    sender: int
    type_message: int  # <--- Adicionado aqui!

# ==========================================
# 4. MEMÓRIA DA IA
# ==========================================
historico = []
MAX_MEMORIA = 6

# ==========================================
# 5. ROTA PRINCIPAL
# ==========================================
@app.post("/chat/send_message")
async def conversar(mensagem: ISendMessageParams):
    global historico
    
    # Adiciona o TEXTO da mensagem do front no histórico
    historico.append(f"👤 Humano: {mensagem.text}")
    
    # O System Prompt Rígido para ele não ficar maluco
    personalidade = (
        "You are Buddy, a friendly English conversation partner. "
        "Your main rule is: ALWAYS directly answer the user's question. "
        "Stay strictly on topic. Be brief, natural, and use emojis. "
        "Do not invent random stories.\n\n"
    )
    
    # Prepara o prompt
    mensagens_recentes = historico[-MAX_MEMORIA:]
    prompt_com_memoria = personalidade + "\n".join(mensagens_recentes) + "\n🤖 English Buddy:"
    
    entradas = tokenizer(prompt_com_memoria, return_tensors="pt").to(modelo.device)
    
    # Gera a resposta com parâmetros focados (temperature 0.4 e max tokens 80)
    saida = modelo.generate(
        **entradas,
        max_new_tokens=80,
        temperature=0.4,
        repetition_penalty=1.15,
        do_sample=True,
        pad_token_id=tokenizer.eos_token_id
    )
    
    # Formatação e Guilhotina (Para ele não falar sozinho)
    resposta_completa = tokenizer.decode(saida[0], skip_special_tokens=True)
    nova_resposta = resposta_completa.replace(prompt_com_memoria, "").strip()
    
    palavras_de_corte = ["👤", "User:", "Humano:", "Human:", "\n🤖", "English Buddy:"]
    for corte in palavras_de_corte:
        nova_resposta = nova_resposta.split(corte)[0]
        
    nova_resposta = nova_resposta.strip()
    
    historico.append(f"🤖 English Buddy: {nova_resposta}")
    
    # 6. MONTA O OBJETO FINAL ESPELHANDO O FRONT-END
    resposta_formatada = {
        "id": int(time.time() * 1000), 
        "text": nova_resposta,         
        "time": datetime.utcnow().isoformat() + "Z", 
        "sender": SenderKey.BUDDY,
        
        # A MÁGICA AQUI: O Buddy responde no mesmo formato que você perguntou!
        # Se você mandou voz (2), ele devolve voz (2). Se mandou texto (1), devolve texto (1).
        "type_message": mensagem.type_message 
    }
    
    return resposta_formatada

# Trava o terminal caso você rode com `python api.py`
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)