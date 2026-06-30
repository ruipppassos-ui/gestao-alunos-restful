require('dotenv').config();
const mongoose = require('mongoose');
const Curso = require('./models/Curso');
const Aluno = require('./models/Aluno');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Ligado ao MongoDB');

    await Aluno.deleteMany({});
    await Curso.deleteMany({});
    console.log('🧹 Coleções limpas');

    const cursosInseridos = await Curso.insertMany([
      { nomeDoCurso: 'Engenharia Informática' },
      { nomeDoCurso: 'Gestão de Empresas' },
      { nomeDoCurso: 'Design Multimédia' }
    ]);
    console.log('📚 Cursos criados');

    await Aluno.insertMany([
      { nome: 'Ana',    apelido: 'Silva',     idCurso: cursosInseridos[0]._id, anoCurricular: 1 },
      { nome: 'Bruno',  apelido: 'Costa',     idCurso: cursosInseridos[1]._id, anoCurricular: 2 },
      { nome: 'Carla',  apelido: 'Ferreira',  idCurso: cursosInseridos[0]._id, anoCurricular: 3 },
      { nome: 'Daniel', apelido: 'Rodrigues', idCurso: cursosInseridos[2]._id, anoCurricular: 1 },
      { nome: 'Eva',    apelido: 'Martins',   idCurso: cursosInseridos[1]._id, anoCurricular: 2 }
    ]);
    console.log('👤 Alunos criados');

    console.log('\n✅ Seed completo!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Erro no seed:', err.message);
    process.exit(1);
  }
}

seed();