const mongoose = require('mongoose');

/**
 * @swagger
 * components:
 *   schemas:
 *     Curso:
 *       type: object
 *       required:
 *         - nomeDoCurso
 *       properties:
 *         _id:
 *           type: string
 *           description: ID gerado automaticamente pelo MongoDB
 *         nomeDoCurso:
 *           type: string
 *           example: Engenharia Informática
 */
const cursoSchema = new mongoose.Schema(
  {
    nomeDoCurso: { type: String, required: true, trim: true, unique: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Curso', cursoSchema);