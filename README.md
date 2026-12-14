# KLIVIM — Key Logistics & Industrial Visual Intelligence Monitor 

## 🎯 Objetivo
Monitorar os acontecimentos em chão de fábrica para evitar gargalos por meio de simulação 3D da linha de inspeção e visualização de produtos industriais em **Realidade Aumentada (WebAR)** diretamente no navegador, utilizando apenas tecnologias estáticas compatíveis com **GitHub Pages** (`HTML5`, `CSS3`, `JavaScript`, `Three.js` e `jsQR`).

---

## 🏭 Funcionamento Passo a Passo
1. **Simulação da Linha Industrial (`index.html`):**
   - Exibe uma esteira transportadora em 3D com seleção de equipamento (esteira leve ou reforçada), tipo de carga, velocidade de operação, avanço temporal e simulação de falhas/gargalos.
   - Na aba **Carga**, o botão **"📷 Visualizar Produtos em AR"** direciona o usuário para o módulo WebAR.
2. **Módulo WebAR de Inspeção (`ar.html`):**
   - Ativa a câmera do dispositivo (`getUserMedia`) e realiza a leitura contínua de **QR Codes** (`jsQR`).
   - Ao identificar um código cadastrado em `products-data.js` (`KL-101` a `KL-105`), o sistema sobrepõe o modelo 3D correspondente em Three.js sobre a imagem da câmera.
   - O usuário pode **girar e dar zoom** no modelo 3D (`OrbitControls`) e consultar **ID, Código, Nome, Tipo, Peso e Status**.
   - Caso o produto possua defeito (`FALHA`), um **indicador vermelho pulsante** é exibido exatamente sobre o ponto da falha no modelo 3D, acompanhado da descrição técnica.

---

## 📝 Instruções de Uso
1. Acesse o site publicado no **GitHub Pages** (HTTPS obrigatório para acesso à câmera).
2. Na tela inicial (`index.html`), explore os controles da linha de inspeção nas abas laterais.
3. Abra a aba **Carga** e clique em **"📷 Visualizar Produtos em AR"** para abrir `ar.html`.
4. Conceda permissão de câmera e aponte para um QR Code contendo um dos códigos abaixo (ou utilize a barra de **Teste rápido** na parte inferior da tela):

| Código | ID | Produto | Tipo | Status |
| :--- | :--- | :--- | :--- | :--- |
| `KL-101` | `PRD-0101` | Motor Elétrico WEG W22 | Motor Trifásico | `OK` |
| `KL-102` | `PRD-0102` | Motoredutor Industrial HGF | Motor + Redutor | `FALHA` (Superaquecimento no mancal traseiro) |
| `KL-103` | `PRD-0103` | Eixo de Transmissão Usinado | Eixo Mecânico | `FALHA` (Trinca por fadiga no rasgo) |
| `KL-104` | `PRD-0104` | Engrenagem Cilíndrica de Aço | Engrenagem | `OK` |
| `KL-105` | `PRD-0105` | Módulo Metálico Reforçado | Carga Industrial | `FALHA` (Deformação na base de apoio) |

=======
## 👥 Divisão de tarefas
### Kevin Hammarstron
Fornecimento dos materiais e arquivos originais: Disponibilização dos arquivos e recursos utilizados como referência e base para o desenvolvimento do projeto.

### Vinicius Rodrigues
Adaptação e implementação do Front-end de acordo com os requisitos do projeto: Reestruturação e modernização do Front-end, incluindo redesign da interface, organização dos controles em abas, melhorias de responsividade e aprimoramento dos efeitos visuais da simulação 3D.

### Mateus Cavalheiro
Adaptação e implementação do Back-end às necessidades do projeto:

### Lais Berndt
Documentação do projeto e desenvolvimento do arquivo README.md: Elaboração, organização e estruturação de toda a documentação técnica do projeto.
