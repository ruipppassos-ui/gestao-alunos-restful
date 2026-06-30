require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const alunosRouter = require('./routes/alunos');
const cursosRouter = require('./routes/cursos');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));

app.use('/alunos', alunosRouter);
app.use('/cursos', cursosRouter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'API de Gestão de Alunos',
    docs: '/api-docs',
    endpoints: { alunos: '/alunos', cursos: '/cursos' }
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Ligado ao MongoDB Atlas');
    app.listen(PORT, () =>
      console.log(`🚀 Servidor a correr em http://localhost:${PORT}`)
    );
  })
  .catch(err => {
    console.error('❌ Erro ao ligar ao MongoDB:', err.message);
    process.exit(1);
  });