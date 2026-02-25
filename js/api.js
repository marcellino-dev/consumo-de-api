// ========================================
// api.js — Responsável por TODAS as
// chamadas HTTP para o backend
// ========================================

const API = 'http://localhost:8080/agendamentos';

// Busca agendamentos de um dia específico
async function apiBuscarPorData(data) {
  const res = await fetch(`${API}?data=${data}`);
  if (!res.ok) throw new Error('Erro ao buscar agendamentos');
  return res.json();
}

// Cria um novo agendamento
async function apiSalvar(agendamento) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(agendamento)
  });
  if (!res.ok) {
    const erro = await res.text();
    throw new Error(erro);
  }
  return res.json();
}

// Atualiza um agendamento existente
async function apiAtualizar(agendamento, clienteOriginal, dataHoraOriginal) {
  const params = new URLSearchParams({
    cliente: clienteOriginal,
    dataHoraAgendamento: dataHoraOriginal
  });
  const res = await fetch(`${API}?${params}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(agendamento)
  });
  if (!res.ok) throw new Error('Erro ao atualizar agendamento');
  return res.json();
}

// Deleta um agendamento
async function apiDeletar(cliente, dataHoraAgendamento) {
  const params = new URLSearchParams({ cliente, dataHoraAgendamento });
  const res = await fetch(`${API}?${params}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Erro ao excluir agendamento');
}