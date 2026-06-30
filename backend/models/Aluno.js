const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Aluno:
 *       type: object
 *       required:
 *         - nome
 *         - apelido
 *         - idCurso
 *         - anoCurricular
 *       properties:
 *         _id:
 *           type: string
 *           description: ID gerado automaticamente pelo MongoDB
 *         nome:
 *           type: string
 *           example: João
 *         apelido:
 *           type: string
 *           example: Silva
 *         idCurso:
 *           type: string
 *           example: 664abc123def456789012345
 *         anoCurricular:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 *           example: 2
 */
const alunoSchema = new mongoose.Schema(
  {
    nome:          { type: String, required: true, trim: true },
    apelido:       { type: String, required: true, trim: true },
    idCurso:       { type: mongoose.Schema.Types.ObjectId, ref: 'Curso', required: true },
    anoCurricular: { type: Number, required: true, min: 1, max: 5 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Aluno', alunoSchema);