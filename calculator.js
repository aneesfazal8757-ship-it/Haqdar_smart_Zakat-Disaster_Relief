const GOLD_NISAB_G = 87.48;
const SILVER_NISAB_G = 612.36;
const form = document.getElementById('zakatForm');
const el = id => document.getElementById(id);
const num = id => Math.max(0, parseFloat(el(id).value) || 0);
const sum = ids => ids.reduce((total, id) => total + num(id), 0);
const pkr = v => 'PKR ' + v.toLocaleString('en-PK', { maximumFractionDigits: 0 });

function calculate() {
  const goldRate = num('gold-rate');
  const silverRate = num('silver-rate');
  const gold = num('gold-weight') * Number(el('gold-unit').value)
             * Number(el('gold-karat').value) / 24 * goldRate;
  const silver = num('silver-weight') * Number(el('silver-unit').value) * silverRate;
  const other = sum(['cash', 'saved', 'receivables', 'investments', 'business']);
  const assets = other + gold + silver;
  const liabilities = sum(['loans', 'wages', 'bills']);
  const net = Math.max(0, assets - liabilities);

  let basis = el('nisab-standard').value;
  if (basis === 'auto') basis = (gold > 0 && silver === 0 && other === 0) ? 'gold' : 'silver';
  const nisab = basis === 'gold' ? GOLD_NISAB_G * goldRate : SILVER_NISAB_G * silverRate;

  // A missing rate would silently value gold or silver at zero
  const missingRate = nisab <= 0
    || (num('gold-weight') > 0 && goldRate <= 0)
    || (num('silver-weight') > 0 && silverRate <= 0);
  const due = !missingRate && net >= nisab;

  el('res-assets').textContent = pkr(assets);
  el('res-liabilities').textContent = pkr(liabilities);
  el('res-nisab').textContent = pkr(nisab);
  el('res-basis').textContent = '(' + basis + ')';
  el('res-net').textContent = pkr(net);
  el('res-zakat').textContent = pkr(due ? net * 0.025 : 0);
  el('res-status').textContent =
    missingRate ? 'Please enter the gold and silver rates.' :
    assets === 0 ? 'Enter your assets above to check eligibility.' :
    due ? 'Your net wealth meets Nisab. Zakat is due if held for one lunar year.' :
    'Your net wealth is below Nisab. No Zakat is due.';
}

form.addEventListener('input', calculate);
form.addEventListener('change', calculate);
form.addEventListener('submit', e => e.preventDefault());
form.addEventListener('reset', () => setTimeout(calculate, 0));
calculate();
