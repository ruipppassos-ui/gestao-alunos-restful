const Aluno = require('../models/Aluno');
const Curso = require('../models/Curso');

exports.getAll = async (req, res) => {
  try {
    // Suporte a pesquisa: GET /alunos?nome=joão
    const filtro = {};
    if (req.query.nome) {
      filtro.$or = [
        { nome:    { $regex: req.query.nome, $options: 'i' } },
        { apelido: { $regex: req.query.nome, $options: 'i' } }
      ];
    }
    if (req.query.idCurso) filtro.idCurso = req.query.idCurso;
    if (req.query.anoCurricular) filtro.anoCurricular = parseInt(req.query.anoCurricular);

    const alunos = await Aluno.find(filtro).populate('idCurso', 'nomeDoCurso');
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter alunos', details: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const aluno = await Aluno.findById(req.params.id).populate('idCurso', 'nomeDoCurso');
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao obter aluno', details: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { nome, apelido, idCurso, anoCurricular } = req.body;

    // Validação de campos obrigatórios
    if (!nome || !apelido || !idCurso || !anoCurricular) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios: nome, apelido, idCurso, anoCurricular' });
    }

    // Validar ano curricular
    if (anoCurricular < 1 || anoCurricular > 5) {
      return res.status(400).json({ error: 'O ano curricular deve ser entre 1 e 5' });
    }

    // Verificar se o curso existe
    const cursoExiste = await Curso.findById(idCurso);
    if (!cursoExiste) {
      return res.status(400).json({ error: 'O curso indicado não existe' });
    }

    const aluno = await Aluno.create({ nome, apelido, idCurso, anoCurricular });
    res.status(201).json(aluno);
  } catch (err) {
    res.status(400).json({ error: 'Erro ao criar aluno', details: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { nome, apelido, idCurso, anoCurricular } = req.body;

    if (!nome || !apelido || !idCurso || !anoCurricular) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    if (anoCurricular < 1 || anoCurricular > 5) {
      return res.status(400).json({ error: 'O ano curricular deve ser entre 1 e 5' });
    }

    const cursoExiste = await Curso.findById(idCurso);
    if (!cursoExiste) {
      return res.status(400).json({ error: 'O curso indicado não existe' });
    }

    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { nome, apelido, idCurso, anoCurricular },
      { new: true, runValidators: true }
    );
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(400).json({ error: 'Erro ao atualizar aluno', details: err.message });
  }
};

exports.patch = async (req, res) => {
  try {
    if (req.body.anoCurricular && (req.body.anoCurricular < 1 || req.body.anoCurricular > 5)) {
      return res.status(400).json({ error: 'O ano curricular deve ser entre 1 e 5' });
    }

    if (req.body.idCurso) {
      const cursoExiste = await Curso.findById(req.body.idCurso);
      if (!cursoExiste) return res.status(400).json({ error: 'O curso indicado não existe' });
    }

    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(400).json({ error: 'Erro ao atualizar aluno', details: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndDelete(req.params.id);
    if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
    res.json({ message: 'Aluno apagado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao apagar aluno', details: err.message });
  }
};