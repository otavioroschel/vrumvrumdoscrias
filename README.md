# VrumVrum dos Crias 🏎️💨

Repositório dedicado aos setups e tunings do Forza. Os dados exibidos neste projeto são consumidos dinamicamente diretamente de uma planilha.

## 📊 Fonte de Dados (Google Sheets)

O banco de dados deste projeto é gerido inteiramente através de uma planilha do Google Sheets.

🔗 **Link da Planilha Base:** (https://docs.google.com/spreadsheets/d/1ODyDFw3jSHIO7hx8mciH33QCBtqIOe1DJTGYgNFjTFE/edit?gid=0#gid=0)

> **Nota:** Para que a aplicação leia os dados corretamente, certifique-se de que a planilha (ou a aba específica) esteja configurada para "Publicar na Web" em formato CSV, ou que o acesso de leitura da API esteja público/autorizado conforme a configuração do projeto.

---

## 🚀 Como rodar o projeto no Visual Studio Code

Este projeto utiliza um ecossistema front-end (React / Vue). Para rodá-lo na sua máquina, siga os passos abaixo:

### Pré-requisitos
* Ter o [Visual Studio Code (VS Code)](https://code.visualstudio.com/) instalado.
* Ter o [Node.js](https://nodejs.org/) instalado na máquina (ele já inclui o `npm`, gerenciador de pacotes).

### Passo a passo

1. **Clone o repositório**
   Abra o terminal e rode o comando abaixo, ou use a interface do próprio VS Code (Source Control) para clonar:
   ```bash
   git clone https://github.com/otavioroschel/vrumvrumdoscrias.git
   ```

2. **Abra o projeto no VS Code**
   No VS Code, vá em `File > Open Folder...` (Arquivo > Abrir Pasta...) e selecione a pasta `vrumvrumdoscrias` (ou a pasta interna específica do código, se houver).

3. **Abra o Terminal Integrado**
   No topo do VS Code, clique em `Terminal > New Terminal` (ou use o atalho `Ctrl + `` `).

4. **Instale as dependências**
   Com o terminal aberto na raiz do projeto, instale os pacotes necessários rodando:
   ```bash
   npm install
   ```

5. **Rode o servidor de desenvolvimento**
   Após a instalação terminar, inicie a aplicação com o comando:
   ```bash
   npm run dev
   # Nota: Caso o projeto tenha sido criado com Create React App antigo ou Vue CLI, o comando pode ser "npm start" ou "npm run serve".
   ```

6. **Acesse no navegador**
   O terminal exibirá um link local (geralmente `http://localhost:5173` ou `http://localhost:3000`). Segure a tecla `Ctrl` e clique no link para abrir o projeto rodando no seu navegador!
