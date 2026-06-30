const Curso = require('../models/Curso');
const Aluno = require('../models/Aluno');

exports.getAll = async (req, res) => {
  try {
    // Suporte a pesquisa: GET /cursos?nome=informática
    const filtro = {};
    if (req.query.nome) {
      filtro.nomeDoCurso = { $regex: req.query.nome, $options: 'i' };
    }
    const cursos = await Curso.find(filtro);
    res.json(cursos);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter cursos', details: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const curso = await Curso.findById(req.params.id);
    if (!curso) return res.status(404).json({ error: 'Curso não encontrado' });
    res.json(curso);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter curso', details: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nomeDoCurso } = req.body;

    if (!nomeDoCurso || nomeDoCurso.trim() === '') {
      return res.status(400).json({ error: 'O nome do curso é obrigatório' });
    }

    // Verificar duplicado
    const existe = await Curso.findOne({
      nomeDoCurso: { $regex: '^' + nomeDoCurso.trim() + '$', $options: 'i' }
    });
    if (existe) {
      return res.status(400).json({ error: 'Já existe um curso com esse nome' });
    }

    const curso = await Curso.create({ nomeDoCurso: nomeDoCurso.trim() });
    res.status(201).json(curso);
  } catch (err) {
    res.status(400).json({ error: 'Erro ao criar curso', details: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { nomeDoCurso } = req.body;

    if (!nomeDoCurso || nomeDoCurso.trim() === '') {
      return res.status(400).json({ error: 'O nome do curso é obrigatório' });
    }

    // Verificar duplicado (excluindo o próprio)
    const existe = await Curso.findOne({
      nomeDoCurso: { $regex: '^' + nomeDoCurso.trim() + '$', $options: 'i' },
      _id: { $ne: req.params.id }
    });
    if (existe) {
      return res.status(400).json({ error: 'Já existe um curso com esse nome' });
    }

    const curso = await Curso.findByIdAndUpdate(
      req.params.id,
      { nomeDoCurso: nomeDoCurso.trim() },
      { new: true, runValidators: true }
    );
    if (!curso) return res.status(404).json({ error: 'Curso não encontrado' });
    res.json(curso);
  } catch (err) {
    res.status(400).json({ error: 'Erro ao atualizar curso', details: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    // Não apagar se tiver alunos inscritos
    const alunosNoCurso = await Aluno.countDocuments({ idCurso: req.params.id });
    if (alunosNoCurso > 0) {
      return res.status(400).json({
        error: 'Não é possível apagar um curso com alunos inscritos',
        alunos: alunosNoCurso
      });
    }

    const curso = await Curso.findByIdAndDelete(req.params.id);
    if (!curso) return res.status(404).json({ error: 'Curso não encontrado' });
    res.json({ message: 'Curso apagado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao apagar curso', details: err.message });
  }
};