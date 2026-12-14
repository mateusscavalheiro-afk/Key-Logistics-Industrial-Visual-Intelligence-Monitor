# KLIVIM — Key Logistics & Industrial Visual Intelligence Monitor

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![A-Frame](https://img.shields.io/badge/A--Frame-EF2D5E?style=for-the-badge&logo=a-frame&logoColor=white)
![AR.js](https://img.shields.io/badge/AR.js-WebAR_6DoF-38BDF8?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Hospedagem-GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)

**Unidade Curricular:** Realidade Virtual aplicada à Simulação Industrial — Turma **MA77** (**Grupo 5**)

---

## ❓ O que é o Software?

O **KLIVIM (Key Logistics & Industrial Visual Intelligence Monitor)** é uma aplicação web que integra **Simulação 3D industrial e Realidade Aumentada (WebAR)**. Permite monitorar uma linha de produção, simular falhas e gargalos, além de realizar inspeções interativas de equipamentos e peças industriais em 3D, diretamente pelo navegador.

---

## 🎯 Objetivos do Projeto

- **Monitorar acontecimentos no chão de fábrica** para antecipar sobrecargas e evitar gargalos operacionais por meio de visualização 3D intuitiva.
- **Integrar Realidade Aumentada na Web (WebAR)** ao contexto industrial de manutenção e inspeção de qualidade, destacando falhas diretamente no componente defeituoso do modelo 3D.
- **Garantir acessibilidade técnica e portabilidade total:** rodar 100% em tecnologias web estáticas (HTML5, CSS3, JavaScript, Three.js, A-Frame e AR.js), hospedadas no **GitHub Pages** (HTTPS), funcionando inclusive em tablets **sem suporte a ARCore/ARKit**.

---

## 🏛️ Arquitetura e Estrutura do Repositório

```mermaid
flowchart LR
    A["index.html<br/>Simulação 3D da Linha Industrial"] -->|"Botão: Visualizar Produtos em AR"| B["ar.html<br/>Módulo WebAR (A-Frame + AR.js)"]
    C["markers.html<br/>Cartela de Marcadores 3x3"] -->|"Leitura via Câmera"| B
    D["products-data.js<br/>Catálogo + Geometrias + Metadados"] --> B
    D --> C
    E["models/*.glb<br/>Motores CAD Multi-peça"] --> B
    F["markers/0..4.png<br/>Marcadores Oficiais Matrix 3x3"] --> C
```

| Arquivo / Pasta | Descrição |
|---|---|
| `index.html` | Simulação 3D completa da esteira industrial (HTML5 + CSS3 + Three.js), painel lateral de 5 abas acessíveis (ARIA), 3 KPIs operacionais/financeiros, modal CAD WEG e efeitos físicos de falha do motor. |
| `ar.html` | Módulo WebAR espacial (A-Frame 1.4.2 + AR.js 3.4.5) com rastreamento 6DoF, persistência inteligente, giroscópio 3DoF, vista explodida animada, balões/setas 3D → 2D, raycasting, movimento X/Y/Z, escala 1:1 e isolamento de peças/erros. |
| `products-data.js` | Banco de dados estático dos 5 produtos industriais (KL-101 a KL-105), descrição individual de todas as **26 subpeças**, vetores de desmontagem, dimensões reais (1:1), coordenadas de falhas e gerador procedural PBR em Three.js. |
| `markers.html` | Página interativa com os 5 marcadores oficiais 3x3 e modo **tela cheia em fundo branco** para facilitar a leitura pela câmera do tablet. |
| `models/motor_weg_3d.glb` | Modelo CAD de alta definição (150.027 vértices), reconstruído em **6 componentes sólidos intactos**, com normais por ângulo de vinco (38°) e materiais PBR distintos (incluindo parafusos em aço inox). |
| `models/motor_256t.glb` | Modelo CAD NEMA 256T convertido de `.stl` para `.glb` multi-peça (**6 subconjuntos**), com destaque térmico de falha na tampa traseira. |
| `markers/0.png` a `4.png` | Imagens oficiais dos marcadores ARToolKit Matrix 3x3 hospedadas localmente no repositório. |

---

## 🏭 Todas as Funcionalidades Implementadas

### 1. Módulo de Simulação Industrial (`index.html`)

#### Identidade Visual, Responsividade e Acessibilidade

- Paleta industrial sóbria em tons de **grafite e aço azul**, reservando cores de estado (verde/amarelo/vermelho) exclusivamente aos indicadores operacionais.
- Cabeçalho responsivo: exibe a etiqueta KLIVIM junto ao nome completo em telas maiores e oculta o nome completo em telas estreitas para preservar a área útil 3D.
- Navegação lateral acessível com papéis ARIA (`tablist`, `tab`, `tabpanel`), atualização de `aria-selected` e suporte completo a teclado (Setas, Home e End).

#### Painel de Controle em 5 Abas

| Aba | Funcionalidades Disponíveis |
|---|---|
| **Equipamento** | Alterna entre **Esteira Leve** (cap. máx. 50 kg, alumínio, motor pequeno) e **Esteira Reforçada** (cap. máx. 150 kg, roletes duplos, motor alto torque). |
| **Carga** | Seleciona 4 perfis de carga por unidade (**Motor WEG 30 kg**, **Motor WEG HGF 50 kg**, **Caixa Média Madeira 80 kg** e **Carga Pesada Metálica 120 kg**), abre a janela de inspeção **CAD 3D oficial WEG (Sketchfab)** e traz o botão **"Visualizar Produtos em AR"**, que abre o módulo `ar.html`. |
| **Velocidade** | Alterna entre os regimes operacionais **Lento**, **Normal** e **Alto**, impactando vazão, aquecimento e taxa de desgaste. |
| **Simulação** | Permite **Pausar/Retomar**, alterar a velocidade do tempo, **Avançar +30 dias**, **Simular até a falha** e **Reiniciar** a linha. |
| **Câmeras** | Alterna instantaneamente entre 3 vistas predefinidas: **Isométrica**, **Close no Motor / Esteira** e **Gargalo**. |

#### Indicadores (KPIs) e Simulação Visual de Falha

- **3 KPIs em tempo real no topo:** monitoramento de temperatura/saúde do motor, taxa de utilização/sobrecarga e impacto financeiro/gargalo, acompanhados por etiquetas projetadas diretamente na cena 3D (Motor Principal, Buffer e Estação).
- **Efeito dramático de rompimento do motor:** na transição para o estado de falha (detectada uma única vez por ocorrência), dispara clarão de impacto, tremor curto de câmera, descarga inicial intensa de faíscas 3D com física balística, emissão densa de fumaça contínua e cartão de alerta com ações de recuperação.

---

### 2. Módulo WebAR de Inspeção de Produtos (`ar.html`)

#### Rastreamento Espacial e Congelamento

- **WebAR 6DoF com Marcadores Matrix 3x3 (AR.js + A-Frame):** funciona em qualquer dispositivo com câmera, sem precisar de ARCore ou ARKit.
- **Persistência Inteligente (Auto-Manter):** suavização reforçada (`smoothCount="10"`) combinada a uma janela de tolerância de 220 ms — caso o marcador saia parcialmente da câmera, o objeto permanece visível sem piscar e reancora automaticamente quando o marcador retorna ao enquadramento.
- **Congelamento Espacial (Fixar na Tela / Voltar ao Marcador):** captura a **matriz 3D exata** (posição, inclinação e tamanho real no instante do clique) e utiliza o **giroscópio 3DoF do tablet** (`DeviceOrientationEvent`) com rotação inversa (`R_t⁻¹ · R_0`) sobre o `#world-pivot`, mantendo o modelo **parado no espaço real** enquanto você movimenta o tablet para inspecionar diferentes áreas da peça.

#### Inspeção Interativa de Peças, Falhas e Vista Explodida

- **Vista Explodida Animada (Explodir / Montar):** separa suavemente todas as subpeças de qualquer um dos 5 modelos ao longo de seus eixos mecânicos reais de desmontagem e exibe **mini-etiquetas flutuantes** sobre cada componente solto na tela.
- **Balão e Seta Flutuante 3D → 2D:** ao tocar diretamente em qualquer parte do modelo 3D (via `Raycaster`), clicar em uma mini-etiqueta ou escolher na aba **Peças**, o componente selecionado brilha em destaque e um **balão técnico com linha tracejada e seta SVG** aponta exatamente para o centro da peça, exibindo nome, descrição técnica e o botão **Isolar Peça**.
- **Isolamento de Peça (Isolar Peça / Mostrar Tudo):** deixa invisível o restante do conjunto e exibe exclusivamente a peça selecionada — funcionando em **100% dos modelos** (inclusive os dois motores CAD `.glb`).
- **Isolamento de Erro (Isolar Erro):** nos produtos com defeito (FALHA), a peça defeituosa pulsa continuamente em vermelho emissivo (com anel indicador), o balão vermelho já abre apontando para o erro e o botão **Isolar Erro** oculta o restante da máquina para diagnóstico focado.

#### Controles Completos no Painel Inferior (3 Abas)

| Aba | Controles |
|---|---|
| **Girar / Escala** | Rotação nos 3 eixos (↺ Y, ↻ Y, ↑ X, ↓ X, ↶ Z, ↷ Z + arraste livre na tela), zoom (− / +), alternância para **Escala Real (1:1 Real)** baseada nas medidas físicas reais do equipamento e reset geral (⟲). |
| **✥ Mover Posição** | Translação livre nos 3 eixos (← Esq, → Dir, ↑ Subir, ↓ Descer, Perto, Longe e ⟲ Centro) para posicionar o modelo em qualquer ponto do chão ou bancada. |
| **Peças (Toque 3D)** | Lista clicável de todas as subpeças do equipamento ativo (com destaque vermelho nas peças com falha), sincronizada com o toque direto no 3D. |

#### Renderização Realista

- **Iluminação de Estúdio Procedural (`studio-env`):** utiliza `THREE.PMREMGenerator` e `ACESFilmicToneMapping` para gerar reflexos metálicos realistas em aço, ferro fundido, latão e pintura industrial, sem depender de arquivos HDRI externos e sem estourar o branco.

---

## 📒 Catálogo Completo de Produtos, Peças e Marcadores

| Marcador | ID | Equipamento | Dimensões Reais | Modelo 3D | Status e Falha | Peças Selecionáveis e Isoláveis |
|---|---|---|---|---|---|---|
| **#0** | KL-101<br/>PRD-0101 | **Motor Elétrico WEG 3D (CAD)**<br/>(30 kg • Motor Trifásico) | 43 × 24 × 31 cm | `models/motor_weg_3d.glb` | OK | 1. Carcaça, Aletas e Pés<br/>2. Escudo / Mancal Traseiro<br/>3. Flange Dianteiro + Parafusos<br/>4. Tampa Defletora + Fixadores<br/>5. Caixa de Ligação<br/>6. Eixo de Saída |
| **#1** | KL-102<br/>PRD-0102 | **Motor Industrial 256T (CAD)**<br/>(50 kg • Motor Trifásico 256T) | 53 × 29 × 40 cm | `models/motor_256t.glb` | FALHA<br/>Superaquecimento (> 95 °C) na tampa/mancal traseiro | 1. Carcaça e Aletas<br/>2. Flange Dianteiro<br/>3. **Tampa e Mancal Traseiro** (falha)<br/>4. Caixa de Ligação<br/>5. Eixo de Saída<br/>6. Pés de Fixação |
| **#2** | KL-103<br/>PRD-0103 | **Eixo de Transmissão Usinado**<br/>(18 kg • Eixo Mecânico) | 54 × 17 × 17 cm | Three.js PBR (LatheGeometry) | FALHA<br/>Trinca por fadiga no rasgo de chaveta | 1. Corpo Torneado CNC<br/>2. Flange de Acoplamento<br/>3. **Colar e Rasgo de Chaveta** (falha)<br/>4. Anel Retentor de Bronze<br/>5. Ponta Estriada |
| **#3** | KL-104<br/>PRD-0104 | **Engrenagem Cilíndrica de Aço**<br/>(12 kg • Engrenagem) | 38 × 38 × 10 cm | Three.js PBR (ExtrudeGeometry) | OK | 1. Coroa Dentada (24 Dentes)<br/>2. Anéis de Face Usinados<br/>3. Cubo Central<br/>4. Parafusos de Travamento |
| **#4** | KL-105<br/>PRD-0105 | **Módulo Metálico Reforçado**<br/>(120 kg • Carga Industrial) | 86 × 55 × 58 cm | Three.js PBR + Textura Canvas | FALHA<br/>Deformação estrutural na longarina frontal | 1. **Longarina Frontal do Skid** (falha)<br/>2. Base Traseira do Skid<br/>3. Gabinete Blindado<br/>4. Faixa de Sinalização (NR-26)<br/>5. Olhais de Içamento |

---

## 🖥️ Tecnologias Utilizadas

| Camada | Tecnologias / Bibliotecas | Finalidade |
|---|---|---|
| **Base Web (Obrigatória)** | HTML5, CSS3, JavaScript (ES6+) | Estrutura, responsividade, acessibilidade ARIA, lógica da simulação e interface AR. |
| **Motor 3D** | Three.js (r164 na simulação / integrado ao A-Frame no AR) | Renderização WebGL, geometrias procedurais, materiais PBR, iluminação PMREM e Raycaster. |
| **Realidade Aumentada** | A-Frame 1.4.2 + AR.js 3.4.5 (ARToolKit Matrix 3x3) | Rastreamento espacial 6DoF por marcadores sem dependência de ARCore/ARKit. |
| **Sensores & HUD** | DeviceOrientationEvent (Giroscópio 3DoF) + SVG | Fixação espacial no ambiente real e projeção dinâmica de balões/setas 3D → 2D. |
| **Pipeline CAD 3D** | Python + glTF 2.0 (.glb) | Conversão STL → GLB, segmentação por componentes sólidos conectados e recálculo de normais por ângulo de vinco (38°). |
| **Versionamento e Deploy** | Git, GitHub e GitHub Pages | Controle de versão em equipe e publicação estática com HTTPS obrigatório para câmera. |

---

## 📝 Instruções de Uso

1. **Abra o site publicado no GitHub Pages** (o protocolo HTTPS é obrigatório para permissão de câmera e sensores de orientação).

2. **Simule a linha industrial (`index.html`):**
   - Teste as 5 abas laterais (Equipamento, Carga, Velocidade, Simulação e Câmeras), acompanhe os KPIs no topo e clique em **Simular até a falha** para observar o impacto visual e o gargalo.

3. **Exiba os marcadores (`markers.html`):**
   - Em um computador (ou imprimindo em folha branca), acesse `markers.html` e clique em um dos 5 marcadores (#0 a #4) para abri-lo em **tela cheia com fundo branco**.

4. **Inicie a Inspeção WebAR (`ar.html`):**
   - No tablet ou smartphone, vá até a aba **Carga** da simulação e clique em **"Visualizar Produtos em AR"** (ou abra `ar.html` diretamente).
   - Conceda acesso à câmera e aponte para o marcador exibido.

5. **Explore os recursos de imersão:**
   - **Toque em qualquer parte da peça 3D** para acender o destaque, abrir o balão flutuante com seta e clicar em **Isolar Peça**.
   - Clique em **Explodir** para animar a separação de todos os subconjuntos com mini-etiquetas.
   - Clique em **Fixar na Tela** para congelar o objeto na posição exata, virar o tablet livremente para percorrer a peça parada no espaço, clicar em **1:1 Real** e usar a aba **✥ Mover Posição** para posicioná-lo no chão ou mesa.
   - Nos marcadores #1, #2 e #4, clique em **Isolar Erro** para visualizar apenas o componente com falha.

---

## 🧠 Desafios Encontrados e Soluções Adotadas

| Desafio Técnico | Solução Implementada |
|---|---|
| **Critério rigoroso de hospedagem estática no GitHub Pages (sem back-end)** | Toda a base de produtos (`products-data.js`), modelos `.glb`, marcadores `.png` e visão computacional (AR.js) foi estruturada 100% no lado do cliente (client-side). |
| **Tablet de testes sem suporte a ARCore** | Substituímos abordagens dependentes de WebXR/ARCore por **A-Frame + AR.js (Matrix 3x3)**, entregando rastreamento espacial 6DoF em qualquer dispositivo com navegador e câmera. |
| **Perda imediata da peça ao sair 1 mm do marcador** | Adicionamos suavização (`smoothCount="10"`) + **Persistência Inteligente (Auto-Manter)** com captura contínua da matriz 3D na câmera. |
| **Objeto congelado nascendo grande demais na frente da câmera ou girando junto com a tela** | Implementamos o componente `pose-tracker`, que decompõe a matriz real da câmera (`camInv · matrixWorld`) no instante do congelamento, e um `#world-pivot` compensado inversamente pelo **giroscópio 3DoF** (`R_t⁻¹ · R_0`), mantendo o modelo parado no ponto exato do espaço real. |
| **Modelos CAD .stl/.glb monolíticos e visual "quebradiço" ao fatiar** | Criamos um pipeline em Python para extrair os **componentes sólidos conectados** reais de cada CAD (ex.: 19 peças reais no `motor_WEG_3D.glb`), separar parafusos em material aço inox e recalcular **normais com ângulo de vinco (38°)**, eliminando bordas serrilhadas e manchas de sombreamento. |
| **Peças metálicas estourando branco sob iluminação padrão do A-Frame** | Desenvolvemos o componente `studio-env` com `THREE.PMREMGenerator` e `ACESFilmicToneMapping`, garantindo contraste e reflexo metálico realista sem depender de HDRI externo. |
| **Projeção precisa de balões/setas em GLBs com buffer de vértices compartilhado** | Implementamos `computeIndexedMeshCenter()` para calcular o centro geométrico exato usando apenas os índices de cada subpeça e projetá-lo em tempo real de 3D para 2D (`vector.project(camera)`). |

---

## 🫂 Divisão de Tarefas

| Integrante | Responsabilidades e Entregas |
|---|---|
| **Kevin Veriato Hammarstron** | Fornecimento do código-base da simulação 3D da linha industrial, modelagem inicial da esteira transportadora e regras de operação e degradação mecânica. |
| **Lais Christiny Berndt** | Documentação técnica completa do projeto, revisão e formatação em Markdown do README.md, elaboração das instruções de uso e conferência final dos critérios da avaliação. |
| **Mateus dos Santos Cavalheiro** | Arquitetura do catálogo estático (`products-data.js`), pipeline de conversão/segmentação CAD multi-peça (`models/motor_weg_3d.glb` e `models/motor_256t.glb`), desenvolvimento completo do módulo WebAR (`ar.html` — AR.js 6DoF, congelamento com giroscópio 3DoF, vista explodida, balões/setas 3D → 2D, raycasting, movimentação X/Y/Z, escala real 1:1 e isolamento de peças/falhas) e cartela de marcadores (`markers.html`). |
| **Vinicius Goedert Rodrigues** | Adequação do front-end da simulação (`index.html`), identidade visual industrial KLIVIM (paleta grafite/aço), reorganização do painel em 5 abas acessíveis (ARIA), responsividade para telas menores e efeitos visuais de impacto na falha do motor. |

---

## 🗒️ Licença

Este projeto é distribuído sob a licença definida em [LICENSE](LICENSE).
