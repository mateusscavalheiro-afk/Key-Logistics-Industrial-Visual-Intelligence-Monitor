# KLIVIM — Key Logistics & Industrial Visual Intelligence Monitor

## Objetivo
Monitorar os acontecimentos em chão de fábrica para evitar gargalos por meio de simulação 3D da linha de inspeção e visualização de produtos industriais em **Realidade Aumentada espacial (WebAR 6DoF)** diretamente no navegador, utilizando tecnologias 100% compatíveis com **GitHub Pages** (`HTML5`, `CSS3`, `JavaScript`, `Three.js`, `A-Frame` e `AR.js`).

---

## Funcionamento Passo a Passo
1. **Simulação da Linha Industrial (`index.html`):**
   - Exibe uma esteira transportadora em 3D com seleção de equipamento (esteira leve ou reforçada), tipo de carga, velocidade de operação, avanço temporal e simulação de falhas/gargalos.
   - Na aba **Carga**, o botão **"📷 Visualizar Produtos em AR"** direciona o usuário para o módulo WebAR (`ar.html`).
2. **Módulo WebAR Espacial (`ar.html`):**
   - Utiliza **`A-Frame` + `AR.js`** com rastreamento de **Marcadores Matrix 3x3** (não depende de ARCore/ARKit — funciona em qualquer tablet, celular ou PC com câmera).
   - Ao apontar a câmera para um marcador (`0` a `4`), o modelo 3D fica **ancorado fisicamente sobre o marcador**: ao movimentar ou inclinar o tablet ao redor do marcador, o usuário visualiza todos os ângulos reais do equipamento.
   - Também oferece botões/gesto de toque para rotação extra e zoom, além do painel técnico exibindo **ID, Código, Nome, Tipo, Peso e Status**.
   - Em produtos com defeito (`FALHA`), a **própria peça defeituosa do modelo 3D** pulsa em vermelho emissivo acompanhada da descrição técnica.
3. **Cartela de Marcadores (`markers.html`):**
   - Exibe os 5 marcadores oficiais (`markers/0.png` a `markers/4.png`) com modo tela cheia em fundo branco para facilitar o teste na tela do computador ou impressão.

---

## Instruções de Uso
1. Acesse o site publicado no **GitHub Pages** (HTTPS obrigatório para acesso à câmera).
2. No computador, abra **`markers.html`** e clique em um dos marcadores para ampliá-lo em tela cheia.
3. No tablet ou celular, abra **`index.html`**, acesse a aba **Carga** e clique em **"📷 Visualizar Produtos em AR"** (ou abra `ar.html` diretamente).
4. Conceda permissão de câmera e aponte para o marcador na tela do computador; movimente o tablet ao redor para inspecionar o modelo 3D em todos os ângulos:

| Marcador | Código | ID | Produto | Modelo 3D | Status |
| :---: | :--- | :--- | :--- | :--- | :--- |
| `#0` | `KL-101` | `PRD-0101` | Motor Elétrico 256T (CAD) | `models/motor_256t.glb` | `OK` |
| `#1` | `KL-102` | `PRD-0102` | Motoredutor Industrial HGF | Three.js Procedural | `FALHA` (Mancal traseiro) |
| `#2` | `KL-103` | `PRD-0103` | Eixo de Transmissão Usinado | Three.js Procedural | `FALHA` (Rasgo de chaveta) |
| `#3` | `KL-104` | `PRD-0104` | Engrenagem Cilíndrica de Aço | Three.js Procedural | `OK` |
| `#4` | `KL-105` | `PRD-0105` | Módulo Metálico Reforçado | Three.js Procedural | `FALHA` (Longarina da base) |

---

## Divisão de Tarefas (Grupo 5)
- **Lais Christiny Berndt:** Documentação e elaboração do `README.md`.
- **Mateus dos Santos Cavalheiro:** Catálogo estático (`products-data.js`), conversão CAD/GLB (`models/motor_256t.glb`), módulo WebAR espacial (`ar.html`) e cartela de marcadores (`markers.html`).
- **Kevin Veriato Hammarstron:** Fornecimento do código base da simulação 3D.
- **Vinicius Goedert Rodrigues:** Adequação do front-end, identidade visual e navegação por abas (`index.html`).
