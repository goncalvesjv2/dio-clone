# DIO Clone

Clone da plataforma da DIO desenvolvido com React, Styled-components e React Router, baseado em protótipo criado no Figma.  
A aplicação simula um fluxo real de autenticação com cadastro e login de usuários.

🔗 **Protótipo no Figma:**  
https://www.figma.com/design/fvjQQNtqaUdpuNixvCZVav/DIO-CLONE?node-id=0-1&p=f&t=x8SXC2ltwD8aHKdq-0

## 🚀 Tecnologias Utilizadas

- React
- JavaScript
- Axios
- Styled-components
- React Router DOM
- React Hook Form
- Yup (validação de formulários)
- json-server (simulação de API REST)

## 🖥️ Funcionalidades

- Página **Home** com banner e chamada para cadastro/login
- Página de **Login** com validação de formulário e integração com API simulada
- Página de **Cadastro** com criação de usuário via API
- **Feed** com cards de projetos (título, descrição, hashtags e likes)
- **Ranking de usuários** com barra de progresso baseada em pontuação
- Header dinâmico conforme estado de autenticação
- Componentes reutilizáveis: Button, Input, Card e UserInfo
- Gerenciamento de formulários com React Hook Form
- Navegação entre páginas com React Router
- Estilização utilizando Styled-components

## Simulação de Back-End

O projeto utiliza o **json-server** para simular uma API REST, permitindo operações básicas de leitura e criação de usuários.
Os dados são armazenados localmente para simular persistência e comunicação cliente-servidor.

### 📡 Métodos HTTP utilizados

- `GET`
- `POST`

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