// ========================================
// main.js — Orquestra o app, conectando
// as chamadas de API com a interface
// ========================================

// ── ESTADO GLOBAL ──
let editTarget = null;
let deleteTarget = null;

// ── DASHBOARD ──
async function loadDashboard() {
  const today = new Date().toISOString().slice(0, 10);
  const wrap = document.getElementById('dashboard-table-wrap');
  wrap.innerHTML = '<div class="empty"><div class="loading"></div></div>';

  try {
    const data = await apiBuscarPorData(today);
    atualizarStats(data);
    wrap.innerHTML = renderTable(data, false);
  } catch {
    wrap.innerHTML = `<div class="empty">
      <div class="empty-icon">⚠️</div>
      <div class="empty-text">Não foi possível conectar à API.<br/>
        <small style="font-size:12px">Verifique se o back-end está rodando em localhost:8081</small>
      </div>
    </div>`;
    resetarStats();
  }
}

// ── SALVAR AGENDAMENTO ──
async function salvarAgendamento() {
  const body = {
    servico:             document.getElementById('n-servico').value.trim(),
    profissional:        document.getElementById('n-profissional').value.trim(),
    dataHoraAgendamento: toISO(document.getElementById('n-dataHora').value),
    cliente:             document.getElementById('n-cliente').value.trim(),
    telefoneCliente:     document.getElementById('n-telefone').value.trim()
  };

  if (!body.servico || !body.profissional || !body.dataHoraAgendamento || !body.cliente) {
    toast('Preencha todos os campos obrigatórios!', 'error');
    return;
  }

  try {
    await apiSalvar(body);
    toast('✅ Agendamento criado com sucesso!');
    limparForm();
  } catch (e) {
    toast('❌ ' + (e.message || 'Erro ao salvar agendamento'), 'error');
  }
}

// ── BUSCAR AGENDAMENTOS POR DATA ──
async function buscarAgendamentos() {
  const data = document.getElementById('l-data').value;
  if (!data) { toast('Selecione uma data!', 'error'); return; }

  const wrap = document.getElementById('lista-resultado');
  wrap.innerHTML = '<div class="empty"><div class="loading"></div></div>';

  try {
    const list = await apiBuscarPorData(data);
    wrap.innerHTML = list.length
      ? renderTable(list, true)
      : '<div class="empty"><div class="empty-icon">📭</div><div class="empty-text">Nenhum agendamento para esta data</div></div>';
  } catch {
    wrap.innerHTML = '<div class="empty"><div class="empty-icon">⚠️</div><div class="empty-text">Erro ao buscar agendamentos</div></div>';
  }
}

// ── CONFIRMAR EDIÇÃO ──
async function confirmarEdicao() {
  if (!editTarget) return;

  const body = {
    servico:             document.getElementById('e-servico').value.trim(),
    profissional:        document.getElementById('e-profissional').value.trim(),
    dataHoraAgendamento: toISO(document.getElementById('e-dataHora').value),
    cliente:             document.getElementById('e-cliente').value.trim(),
    telefoneCliente:     document.getElementById('e-telefone').value.trim()
  };

  try {
    await apiAtualizar(body, editTarget.cliente, editTarget.dataHoraAgendamento);
    toast('✅ Agendamento atualizado!');
    closeModal();
    buscarAgendamentos();
  } catch {
    toast('❌ Erro ao atualizar agendamento', 'error');
  }
}

// ── CONFIRMAR EXCLUSÃO ──
async function confirmarExclusao() {
  if (!deleteTarget) return;

  try {
    await apiDeletar(deleteTarget.cliente, deleteTarget.dataHoraAgendamento);
    toast('✅ Agendamento excluído!');
    closeDelModal();
    buscarAgendamentos();
  } catch {
    toast('❌ Erro ao excluir agendamento', 'error');
  }
}

// ── INICIALIZAÇÃO ──
document.addEventListener('DOMContentLoaded', () => {
  const hoje = new Date().toISOString().slice(0, 10);
  document.getElementById('l-data').value = hoje;
  loadDashboard();
});