const { adicionarTarefa, concluirTarefa, listarTarefas} = require(',/modules/tarefas');
const { tarefasPorPrioridade, gerarIdsTarefas, paginar} = require(',/modyules/geradores')

adicionarTarefa('Configurar anco de doados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escreverr teste unitarios','media');
adicionarTarefa('Atualizar documentaçâo', 'baixa');
adicionarTarefa('Deploy do servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media')

concluirTarefa(1);

console.log('\n Tarefas de alta prioridade:');
const todasTarefas = listarTarefas();
for (const tarefa of tarefasPorPrioridade(todasTarefas, 'alta')) {
    const status = tarefa.concluida? '✅' : '⏳';
    console.log(' $(status) [${tarefa.id}] ${tarefa.titulo}');

}

console.log('\n📄 Paginação de tarefas (3 por página):');
const paginas = paginar(todasTarefas, 3);

const pagina1 = paginas.next().value;
console.log('\n  Página 1:');
pagina1.forEach(t => console.log(`    • [${t.prioridade.toUpperCase()}] ${t.titulo}`));

const pagina2 = paginas.next().value;
console.log('\n  Página 2:');
pagina2.forEach(t => console.log(`    • [${t.prioridade.toUpperCase()}] ${t.titulo}`));

// ─────────────────────────────────────────────
// 5. DESAFIO — Gerar 5 IDs sequenciais
// ─────────────────────────────────────────────
console.log('\n🔑 IDs gerados:');
const gerador = gerarIdsTarefas('TASK');
for (let i = 0; i < 5; i++) {
  console.log(`  ${gerador.next().value}`);
}