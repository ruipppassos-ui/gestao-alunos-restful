const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gestão de Alunos',
      version: '1.0.0',
      description: 'API RESTful desenvolvida com Node.js, Express e MongoDB Atlas.'
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Desenvolvimento local' },
      { url: 'https://SEU-PROJETO.onrender.com', description: 'Produção (Render)' }
    ]
  },
  apis: ['./routes/*.js', './models/*.js']
};

module.exports = swaggerJsdoc(options);