# 🖥️ DIO Clone

Clone da plataforma da DIO, desenvolvido com React.js, Styled-components e React Router, com páginas de Home, Login, Cadastro e Feed, incluindo cards de projetos e ranking de usuários.

## 🚀 Tecnologias utilizadas

- React.js
- JavaScript
- Axios
- Styled-components
- React Router
- React Hook Form
- Yup (validação de formulários)
- API local para usuários (json-server)

## 🖥️ Funcionalidades

- Página Home com banner e chamada para cadastro/login
- Página de Login com validação de formulário e integração com API local
- Página de Cadastro com validação de formulário e criação de usuário via API
- Feed com cards de projetos, incluindo título, descrição, hashtags e likes
- Ranking de usuários com barra de progresso indicando percentual de pontos
- Header dinâmico que altera elementos dependendo se o usuário está autenticado
- Componentes reutilizáveis: Button, Input, Card, UserInfo
- Estilização completa com Styled-components
- Gerenciamento de estado e formulários com React Hook Form
- Navegação entre páginas usando React Router

## ▶️ Como executar o projeto

### 1. Clone o repositório:
```bash
git clone https://github.com/goncalvesjv2/dio-clone.git
```

### 2. Acesse o projeto:
```bash
cd dio-clone
```

### 3. Instale as dependências:
```bash
npm install
```

### 4. Execute o projeto:
- **Terminal 1:** Execute a aplicação React
```bash
    npm start
```

- **Terminal 2:** Execute a API local (json-server)
```bash
    yarn api
```