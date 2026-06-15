const tarefas = [];
let proximo = 1;



function adicionarTarefa(titulo, prioridade = 'media') {
  const tarefa = {
    id: proximoId++,
    titulo,
    prioridade,
    concluida: false,
    criadaEm: new Date().toISOString(),
  };
  tarefas.push(tarefa);
  return tarefa;
}

/**
 * Marca uma tarefa como concluída.
 * @param {number} id
 * @returns {object|null}
 */
function concluirTarefa(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.concluida = true;
    return tarefa;
  }
  return null;
}

/**
 * Retorna todas as tarefas (ou filtra por status).
 * @param {boolean|null} concluida - null = todas
 */
function listarTarefas(concluida = null) {
  if (concluida === null) return tarefas;
  return tarefas.filter(t => t.concluida === concluida);
}

module.exports = { adicionarTarefa, concluirTarefa, listarTarefas }