# 🎯 Gerador de Quiz com IA

Uma aplicação web completa para gerar quizzes personalizados usando a API do Google Gemini. O sistema permite criar questionários sobre qualquer tema, com diferentes níveis de dificuldade e em múltiplos idiomas.

## 📋 Índice

- [Características](#-características)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Uso](#-uso)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [API Endpoints](#-api-endpoints)
- [Personalização](#-personalização)

## ✨ Características

- 🤖 **Geração de Quiz com IA**: Utiliza o Google Gemini para criar perguntas inteligentes e contextualizadas
- 🎚️ **Níveis de Dificuldade**: Escolha entre 5 níveis (Estagiário, Júnior, Regular, Sênior, Expert)
- 🌍 **Suporte Multilíngue**: Gere quizzes em 9 idiomas diferentes
- 📊 **Sistema de Pontuação**: Acompanhe seu desempenho com feedback detalhado
- 💡 **Explicações Educativas**: Cada resposta inclui explicações sobre por que está correta ou incorreta
- 🎨 **Interface Moderna**: Design responsivo e intuitivo construído com React
- ⚡ **API Rápida**: Backend em FastAPI para processamento eficiente

## 🛠️ Tecnologias

### Backend
- [Python 3.x](https://www.python.org/)
- [FastAPI](https://fastapi.tiangolo.com/) - Framework web moderno e rápido
- [Google Gemini API](https://ai.google.dev/) - Modelo de IA generativa
- [Pydantic](https://docs.pydantic.dev/) - Validação de dados
- [python-dotenv](https://pypi.org/project/python-dotenv/) - Gerenciamento de variáveis de ambiente

### Frontend
- [React 19.x](https://react.dev/)
- [JavaScript ES6+](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS)

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Python 3.8+**: [Download Python](https://www.python.org/downloads/)
- **Node.js 14+** e **npm**: [Download Node.js](https://nodejs.org/)
- **Chave da API do Google Gemini**: [Obter chave](https://makersuite.google.com/app/apikey)

## 🚀 Instalação

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd Gemini_API
```

### 2. Configuração do Backend

```bash
# Navegue até o diretório do backend
cd backend

# Crie um ambiente virtual (recomendado)
python -m venv venv

# Ative o ambiente virtual
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Instale as dependências
pip install fastapi uvicorn python-dotenv google-generativeai
```

### 3. Configuração do Frontend

```bash
# Navegue até o diretório do frontend
cd ../frontend

# Instale as dependências
npm install
```

## ⚙️ Configuração

### Configurar a API Key do Gemini

1. Copie o arquivo de exemplo:
```bash
cd backend
cp .env.example .env
```

2. Edite o arquivo [`.env`](backend/.env) e adicione sua chave da API:
```env
GEMINI_API_KEY=sua_chave_api_aqui
```

> **⚠️ Importante**: Nunca compartilhe ou faça commit da sua chave API. O arquivo `.env` já está incluído no `.gitignore`.

## 🎮 Uso

### Iniciar o Backend

```bash
cd backend
uvicorn main:app --reload
```

O servidor estará disponível em: `http://localhost:8000`

### Iniciar o Frontend

Em um novo terminal:

```bash
cd frontend
npm start
```

A aplicação abrirá automaticamente em: `http://localhost:3000`

### Usando a Aplicação

1. **Configurar o Quiz**:
   - Escolha o número de questões (1-20)
   - Selecione o tema desejado
   - Defina o nível de dificuldade
   - Escolha o idioma
   - Selecione o modelo do Gemini

2. **Responder as Questões**:
   - Leia cada pergunta cuidadosamente
   - Selecione uma ou mais respostas (quando aplicável)
   - Navegue entre as questões usando os botões

3. **Ver Resultados**:
   - Confira sua pontuação final
   - Revise as respostas corretas e incorretas
   - Leia as explicações detalhadas
   - Reinicie para fazer um novo quiz

## 📁 Estrutura do Projeto

```
Gemini_API/
├── backend/
│   ├── main.py              # Aplicação FastAPI e endpoints
│   ├── gemini_utils.py      # Funções de integração com Gemini
│   ├── requirements.txt     # Dependências Python
│   ├── .env.example         # Exemplo de configuração
│   └── .gitignore          # Arquivos ignorados pelo Git
│
├── frontend/
│   ├── public/             # Arquivos estáticos
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputScreen.js      # Tela de configuração
│   │   │   ├── InputScreen.css
│   │   │   ├── QuizScreen.js       # Tela do quiz
│   │   │   ├── QuizScreen.css
│   │   │   ├── ResultsScreen.js    # Tela de resultados
│   │   │   └── ResultsScreen.css
│   │   ├── App.js          # Componente principal
│   │   ├── App.css
│   │   └── index.js        # Ponto de entrada
│   ├── package.json        # Dependências Node.js
│   └── .gitignore
│
└── README.md               # Este arquivo
```

## 🔌 API Endpoints

### POST `/quiz_gen/`

Gera um quiz personalizado usando a API do Gemini.

**Request Body:**
```json
{
  "num_questions": 5,
  "topic": "Python Programming",
  "difficulty": "regular",
  "model": "gemini-3.1-flash-lite",
  "language": "english"
}
```

**Parâmetros:**
- `num_questions` (int, obrigatório): Número de questões (1-20)
- `topic` (string, obrigatório): Tema do quiz
- `difficulty` (string, opcional): Nível de dificuldade
  - Opções: `intern`, `junior`, `regular`, `senior`, `expert`
  - Padrão: `regular`
- `model` (string, opcional): Modelo do Gemini a usar
  - Padrão: `gemini-3.1-flash-lite`
- `language` (string, opcional): Idioma do quiz
  - Opções: `english`, `spanish`, `brasilian portuguese`, `portuguese`, `french`, `german`, `italian`, `japanese`, `korean`
  - Padrão: `english`

**Response:**
```json
{
  "quiz_title": "Python Programming Quiz",
  "questions": [
    {
      "question_number": 1,
      "question_text": "What is a list in Python?",
      "options": {
        "a": "A mutable sequence",
        "b": "An immutable sequence",
        "c": "A dictionary",
        "d": "A set",
        "e": "A tuple"
      },
      "correct_answer": ["a"],
      "explanation": "Lists in Python are mutable sequences..."
    }
  ]
}
```

## 🎨 Personalização

### Modificar Níveis de Dificuldade

Edite o arquivo [`backend/main.py`](backend/main.py:26) para adicionar ou modificar níveis:

```python
difficulty: Literal['intern', 'junior', 'regular', 'senior', 'expert']
```

### Adicionar Novos Idiomas

Atualize a lista de idiomas em [`backend/main.py`](backend/main.py:28):

```python
language: Literal['english', 'spanish', 'brasilian portuguese', ...]
```

### Personalizar o Prompt do Gemini

Modifique a função [`quiz_gen()`](backend/gemini_utils.py:4) em [`backend/gemini_utils.py`](backend/gemini_utils.py) para ajustar como as perguntas são geradas.

### Estilização do Frontend

Os arquivos CSS de cada componente podem ser encontrados em:
- [`frontend/src/components/InputScreen.css`](frontend/src/components/InputScreen.css)
- [`frontend/src/components/QuizScreen.css`](frontend/src/components/QuizScreen.css)
- [`frontend/src/components/ResultsScreen.css`](frontend/src/components/ResultsScreen.css)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto é de código aberto e está disponível para uso educacional e comercial.

## 🐛 Problemas Conhecidos

- O backend deve estar rodando antes do frontend para evitar erros de conexão
- A API do Gemini pode ter limites de taxa dependendo do seu plano
- Certifique-se de que a porta 8000 (backend) e 3000 (frontend) estejam disponíveis

## 📧 Suporte

Se encontrar problemas ou tiver dúvidas:
1. Verifique se todas as dependências estão instaladas corretamente
2. Confirme que sua chave API do Gemini está configurada
3. Verifique os logs do console para mensagens de erro

---