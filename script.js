const incomeInputs = document.querySelectorAll('.income');
const expenseInputs = document.querySelectorAll('.expense');

// DARK MODE TOGGLE
const toggle = document.getElementById('darkToggle');

if (toggle) {
  toggle.onclick = () => {
    document.body.classList.toggle('dark');
    localStorage.setItem(
      'darkMode',
      document.body.classList.contains('dark')
    );
  };
}

// persist dark mode on page load
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
}

if (toggle) {
  toggle.onclick = () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('darkMode', isDark);
    toggle.textContent = isDark ? '☀️' : '🌙';
  };
}

// set icon on page load
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
  toggle.textContent = '☀️';
}

function calculateTotals() {
  let income = 0;
  let expenses = 0;

  incomeInputs.forEach(i => income += Number(i.value || 0));
  expenseInputs.forEach(e => expenses += Number(e.value || 0));

  const net = income - expenses;

  localStorage.setItem('income', income);
  localStorage.setItem('expenses', expenses);
  localStorage.setItem('net', net);

  const netEl = document.getElementById('net');
  const statusEl = document.getElementById('status');

  if (netEl) {
    netEl.textContent = `$${net.toFixed(2)}`;

    if (net > 0) {
      statusEl.textContent = 'You’re saving money. Nice.';
      statusEl.style.color = 'green';
    } else if (net < 0) {
      statusEl.textContent = 'You’re spending more than you earn.';
      statusEl.style.color = 'red';
    } else {
      statusEl.textContent = 'You’re breaking even.';
      statusEl.style.color = '#6b7280';
    }
  }
}

if (incomeInputs.length) {
  [...incomeInputs, ...expenseInputs].forEach(input => {
    input.addEventListener('input', calculateTotals);
  });
}

// Export page logic
if (document.getElementById('totalIncome')) {
  const income = Number(localStorage.getItem('income') || 0);
  const expenses = Number(localStorage.getItem('expenses') || 0);
  const net = Number(localStorage.getItem('net') || 0);

  document.getElementById('totalIncome').textContent = `$${income.toFixed(2)}`;
  document.getElementById('totalExpenses').textContent = `$${expenses.toFixed(2)}`;
  document.getElementById('netIncome').textContent = `$${net.toFixed(2)}`;

  const semesterNet = net * 4;
  document.getElementById('semesterProjection').textContent = `$${semesterNet.toFixed(2)}`;
}

function exportCSV() {
  const income = localStorage.getItem('income') || 0;
  const expenses = localStorage.getItem('expenses') || 0;
  const net = localStorage.getItem('net') || 0;

  const rows = [
    ['Category', 'Amount'],
    ['Total Income', income],
    ['Total Expenses', expenses],
    ['Monthly Net', net],
    ['Semester Projection', net * 4]
  ];

  const csvContent = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'student-budget-summary.csv';
  a.click();

  URL.revokeObjectURL(url);
}