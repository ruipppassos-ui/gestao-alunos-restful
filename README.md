# 🎓 Gestão de Alunos — Atividade Prática #1

## 🔗 Links de Deploy
| | URL |
|---|---|
| 🌐 Frontend | `https://SEU-PROJETO.vercel.app` |
| ⚙️ API | `https://SEU-PROJETO.onrender.com` |
| 📄 Swagger | `https://SEU-PROJETO.onrender.com/api-docs` |

## Arrancar o JSON-Server (Partes 2 e 3)
```bash
cd mock-server
npm install
npm start
# Abre http://localhost:3001
```

## Arrancar o Backend real (Parte 4)
```bash
cd backend
cp .env.example .env   # preenche o MONGO_URI
npm install
node seed.js           # popula a BD (só uma vez)
npm run dev
# API em http://localhost:5000
# Swagger em http://localhost:5000/api-docs
```

## Ligar o Frontend ao Backend real
No `frontend/index.html`, muda a linha:
```js
const API_BASE = 'http://localhost:5000';
```