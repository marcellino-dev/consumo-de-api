// ========================================
// ui.js — Responsável por TUDO que
// aparece na tela (DOM, HTML dinâmico)
// ========================================

// ── TOAST (notificações) ──
function toast(msg, type = 'success') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'show ' + type;
  setTimeout(() => el.className = '', 3000);
}

// ── TABS (navegação entre telas) ──
function showTab(name) {
  document.querySelectorAll('.tabs').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  event.currentTarget.classList.add('active');
  if (name === 'dashboard') loadDashboard();
}

// ── UTILS (funções auxiliares) ──
function formatDT(str) {
  if (!str) return '—';
  const d = new Date(str);
  return d.toLocaleString('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function toISO(dtLocal) {
  return dtLocal + ':00';
}

// ── TABELA ──
function renderTable(list, showActions) {
  if (!list.length) {
    return `<div class="empty">
      <div class="empty-icon">📭</div>
      <div class="empty-text">Nenhum agendamento</div>
    </div>`;
  }

  const rows = list.map(a => `
    <tr>
      <td><span class="badge badge-gold">${a.servico || '—'}</span></td>
      <td>${a.profissional || '—'}</td>
      <td>${a.cliente || '—'}</td>
      <td>${a.telefoneCliente || '—'}</td>
      <td class="time-display">${formatDT(a.dataHoraAgendamento)}</td>
      ${showActions ? `
      <td>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline btn-sm" onclick='openEdit(${JSON.stringify(a)})'>✏️ Editar</button>
          <button class="btn btn-danger btn-sm" onclick='openDel("${a.cliente}", "${a.dataHoraAgendamento}")'>🗑️</button>
        </div>
      </td>` : '<td></td>'}
    </tr>
  `).join('');

  return `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Serviço</th>
            <th>Profissional</th>
            <th>Cliente</th>
            <th>Telefone</th>
            <th>Data / Hora</th>
            <th>${showActions ? 'Ações' : ''}</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

// ── STATS DO DASHBOARD ──
function atualizarStats(data) {
  document.getElementById('stat-total').textContent = data.length;
  document.getElementById('stat-servicos').textContent = new Set(data.map(d => d.servico)).size;
  document.getElementById('stat-profissionais').textContent = new Set(data.map(d => d.profissional)).size;
}

function resetarStats() {
  ['stat-total', 'stat-servicos', 'stat-profissionais'].forEach(id => {
    document.getElementById(id).textContent = '—';
  });
}

// ── MODAL DE EDIÇÃO ──
function openEdit(agendamento) {
  editTarget = agendamento;
  document.getElementById('e-servico').value = agendamento.servico || '';
  document.getElementById('e-profissional').value = agendamento.profissional || '';
  document.getElementById('e-dataHora').value = agendamento.dataHoraAgendamento
    ? agendamento.dataHoraAgendamento.slice(0, 16) : '';
  document.getElementById('e-cliente').value = agendamento.cliente || '';
  document.getElementById('e-telefone').value = agendamento.telefoneCliente || '';
  document.getElementById('modal-edit').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-edit').classList.remove('open');
  editTarget = null;
}

// ── MODAL DE EXCLUSÃO ──
function openDel(cliente, dataHoraAgendamento) {
  deleteTarget = { cliente, dataHoraAgendamento };
  document.getElementById('del-nome').textContent = cliente;
  document.getElementById('modal-del').classList.add('open');
}

function closeDelModal() {
  document.getElementById('modal-del').classList.remove('open');
  deleteTarget = null;
}

// ── FORMULÁRIO ──
function limparForm() {
  ['n-servico', 'n-profissional', 'n-dataHora', 'n-cliente', 'n-telefone'].forEach(id => {
    document.getElementById(id).value = '';
  });
}