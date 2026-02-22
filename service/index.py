import pandas as pd
import re

caminho_arquivo = 'train.csv' 

print("⏳ Lendo o dataset...")
try:
    df = pd.read_csv(caminho_arquivo)
    print("✅ Dataset carregado com sucesso!\n")
except FileNotFoundError:
    print(f"❌ Arquivo {caminho_arquivo} não encontrado!")
    exit()

conversas_formatadas = []

# Vamos testar pegando as primeiras 1000 conversas
for index, row in df.head(1000).iterrows():
    if 'dialog' in row:
        dialogo_bruto = str(row['dialog'])
        
        # 1. Separando as falas e limpando colchetes e aspas esquisitas
        linhas = dialogo_bruto.split('\n')
        falas = [re.sub(r"^\[?['\"]|['\"]\]?$", "", linha.strip()).strip() for linha in linhas]
        
        chat_formatado = ""
        for i, fala in enumerate(falas):
            if fala == "": continue
            
            # Intercala entre Humano e a IA (English Buddy)
            if i % 2 == 0:
                chat_formatado += f"👤 Humano: {fala}\n"
            else:
                chat_formatado += f"🤖 English Buddy: {fala}\n"
        
        if chat_formatado:
            conversas_formatadas.append(chat_formatado)

# Salvando
df_limpo = pd.DataFrame({'texto_treinamento': conversas_formatadas})
df_limpo.to_csv('dados_prontos_para_ia.csv', index=False)

print("\n🎉 Limpeza concluída! Veja um exemplo real de como ficou a 1ª conversa:")
print("=" * 60)
if conversas_formatadas:
    print(conversas_formatadas[0])
else:
    print("❌ Nenhuma conversa foi formatada. Algo deu errado na leitura.")
print("=" * 60)
print("Arquivo 'dados_prontos_para_ia.csv' foi criado com sucesso!")