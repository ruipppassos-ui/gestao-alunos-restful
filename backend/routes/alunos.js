const router = require('express').Router();
const ctrl = require('../controllers/alunosController');

/**
 * @swagger
 * tags:
 *   name: Alunos
 *   description: Gestão de alunos
 */

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Listar todos os alunos
 *     tags: [Alunos]
 *     responses:
 *       200:
 *         description: Lista de alunos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Aluno'
 */
router.get('/', ctrl.getAll);

/**
 * @swagger
 * /alunos/{id}:
 *   get:
 *     summary: Obter aluno por ID
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Aluno encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Aluno'
 *       404:
 *         description: Aluno não encontrado
 */
router.get('/:id', ctrl.getById);

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Criar novo aluno
 *     tags: [Alunos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Aluno'
 *     responses:
 *       201:
 *         description: Aluno criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post('/', ctrl.create);

/**
 * @swagger
 * /alunos/{id}:
 *   put:
 *     summary: Atualizar aluno completo
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Aluno'
 *     responses:
 *       200:
 *         description: Aluno atualizado
 *       404:
 *         description: Aluno não encontrado
 */
router.put('/:id', ctrl.update);

/**
 * @swagger
 * /alunos/{id}:
 *   patch:
 *     summary: Atualizar aluno parcialmente
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Aluno atualizado
 *       404:
 *         description: Aluno não encontrado
 */
router.patch('/:id', ctrl.patch);

/**
 * @swagger
 * /alunos/{id}:
 *   delete:
 *     summary: Apagar aluno
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Aluno apagado com sucesso
 *       404:
 *         description: Aluno não encontrado
 */
router.delete('/:id', ctrl.remove);

module.exports = router;