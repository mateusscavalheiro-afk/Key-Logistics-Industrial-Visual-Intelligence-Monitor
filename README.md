# KLIVIM — Key Logistics & Industrial Visual Intelligence Monitor

## Objetivo
Monitorar os acontecimentos em chão de fábrica para evitar gargalos por meio de simulação 3D da linha de inspeção e visualização de produtos industriais em **Realidade Aumentada espacial (WebAR 6DoF)** diretamente no navegador, utilizando tecnologias 100% compatíveis com **GitHub Pages** (`HTML5`, `CSS3`, `JavaScript`, `Three.js`, `A-Frame` e `AR.js`).

---

## Funcionamento Passo a Passo
1. **Simulação da Linha Industrial (`index.html`):**
   - Exibe uma esteira transportadora em 3D com seleção de equipamento (esteira leve ou reforçada), tipo de carga, velocidade de operação, avanço temporal e simulação de falhas/gargalos.
   - Na aba **Carga**, o botão **"📷 Visualizar Produtos em AR"** direciona o usuário para o módulo WebAR (`ar.html`).
2. **Módulo WebAR Espacial (`ar.html`):**
   - Utiliza **`A-Frame` + `AR.js`** com rastreamento de **Marcadores Matrix 3x3** (funciona em qualquer tablet, celular ou PC com câmera, sem depender de ARCore/ARKit).
   - **Persistência Inteligente:** se o marcador sair brevemente do enquadramento da câmera, o sistema mantém o modelo 3D visível na tela automaticamente e retorna ao rastreamento 6DoF assim que o marcador reaparece (além do botão **📌 Fixar na Tela** para inspeção livre).
   - **Controle Total 3D:** abas para **Girar** nos 3 eixos (`X`, `Y`, `Z`), **Mover Posição** (`X`, `Y`, `Z` para posicionar no chão ou bancada) e **Escala Real `1:1 Real`** proporcional às dimensões físicas reais de cada equipamento.
   - **Seleção e Isolamento de Peças (todos os 5 modelos):** é possível tocar diretamente na peça 3D (via *Raycaster*) ou selecioná-la na aba **🧩 Peças** para destacá-la com brilho, ler sua descrição técnica e **isolar apenas aquela peça** (ocultando o restante do conjunto).
   - **Isolamento de Falha (`⚠️ Isolar Erro`):** nos itens com defeito (`FALHA`), um botão dedicado destaca e isola exclusivamente o componente defeituoso pulsando em vermelho com o diagnóstico técnico.
3. **Cartela de Marcadores (`markers.html`):**
   - Exibe os 5 marcadores oficiais (`markers/0.png` a `markers/4.png`) com modo tela cheia em fundo branco para facilitar a leitura pela câmera.

---

## Instruções de Uso
1. Acesse o site publicado no **GitHub Pages** (HTTPS obrigatório para acesso à câmera).
2. No computador, abra **`markers.html`** e clique em um dos marcadores para ampliá-lo em tela cheia.
3. No tablet ou celular, abra **`index.html`**, acesse a aba **Carga** e clique em **"📷 Visualizar Produtos em AR"** (ou abra `ar.html` diretamente).
4. Aponte a câmera para o marcador e explore as abas **🔄 Girar / Escala (`1:1 Real`)**, **✥ Mover Posição**, **🧩 Peças (Clique)** e **⚠️ Isolar Erro**:

| Marcador | Código | ID | Produto | Dimensões Reais | Modelo 3D | Status |
| :---: | :--- | :--- | :--- | :---: | :--- | :--- |
| `#0` | `KL-101` | `PRD-0101` | Motor Elétrico WEG 3D (CAD) | `43 × 24 × 31 cm` | `models/motor_weg_3d.glb` (6 peças) | `OK` |
| `#1` | `KL-102` | `PRD-0102` | Motor Industrial 256T (CAD) | `53 × 29 × 40 cm` | `models/motor_256t.glb` (6 peças) | `FALHA` (Tampa traseira) |
| `#2` | `KL-103` | `PRD-0103` | Eixo de Transmissão Usinado | `54 × 17 × 17 cm` | Three.js PBR (5 peças) | `FALHA` (Rasgo de chaveta) |
| `#3` | `KL-104` | `PRD-0104` | Engrenagem Cilíndrica de Aço | `38 × 38 × 10 cm` | Three.js PBR (4 peças) | `OK` |
| `#4` | `KL-105` | `PRD-0105` | Módulo Metálico Reforçado | `86 × 55 × 58 cm` | Three.js PBR (5 peças) | `FALHA` (Longarina da base) |

---

## Divisão de Tarefas (Grupo 5)
- **Lais Christiny Berndt:** Documentação e elaboração do `README.md`.
- **Mateus dos Santos Cavalheiro:** Catálogo estático e segmentação de peças (`products-data.js`), conversão CAD multi-peça (`models/motor_256t.glb`), módulo WebAR espacial (`ar.html`) e cartela de marcadores (`markers.html`).
- **Kevin Veriato Hammarstron:** Fornecimento do código base da simulação 3D. 
- **Vinicius Goedert Rodrigues:** Adequação do front-end, identidade visual e navegação por abas (`index.html`).
