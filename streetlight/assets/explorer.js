const TEXT = {
  en: {
    systems: {edge: 'Network edge', iot: 'IoT and firmware', browser: 'Browsers', os: 'Operating systems', mobile: 'Mobile platforms', client: 'Client applications', enterprise: 'Enterprise software', ics: 'Industrial control'},
    records: {kev: 'CISA KEV', project_zero: 'Project Zero'},
    larger: 'study more', smaller: 'study less', equal: 'equal',
    lead: (paper, record, name, neglected) => `Network edge receives ${paper} of the papers and holds ${record} of the ${name} entries. ${neglected ? 'By this record, it looks neglected.' : 'By this record, it does not look neglected.'}`,
    papers: 'Papers', entries: 'entries', empty: 'Enter at least one count above zero.',
    summary: count => count ? `${count} of 8 answers depend on the record you choose (highlighted).` : 'Both records agree on all eight systems.',
    headings: ['System', 'Your share', 'CISA KEV', 'Project Zero'],
  },
  pt: {
    systems: {edge: 'Borda de rede', iot: 'IoT e firmware', browser: 'Navegadores', os: 'Sistemas operacionais', mobile: 'Plataformas móveis', client: 'Aplicações cliente', enterprise: 'Software corporativo', ics: 'Controle industrial'},
    records: {kev: 'CISA KEV', project_zero: 'Project Zero'},
    larger: 'estuda mais', smaller: 'estuda menos', equal: 'igual',
    lead: (paper, record, name, neglected) => `A borda de rede recebe ${paper} dos artigos e tem ${record} das entradas do ${name}. ${neglected ? 'Por este registro, ela parece negligenciada.' : 'Por este registro, ela não parece negligenciada.'}`,
    papers: 'Artigos', entries: 'entradas', empty: 'Informe ao menos uma contagem acima de zero.',
    summary: count => count ? `${count} de 8 respostas dependem do registro escolhido (em destaque).` : 'Os dois registros concordam nos oito sistemas.',
    headings: ['Sistema', 'Sua parcela', 'CISA KEV', 'Project Zero'],
  },
};
const locale = document.documentElement.lang.startsWith('pt') ? 'pt-BR' : 'en-US';
const text = TEXT[locale.slice(0, 2)];
const SYSTEMS = Object.keys(text.systems);
const element = id => document.getElementById(id);
const percent = share => (100 * share).toLocaleString(locale, {minimumFractionDigits: 1, maximumFractionDigits: 1}) + '%';
const points = gap => (gap > 0 ? '+' : '') + (100 * gap).toLocaleString(locale, {minimumFractionDigits: 1, maximumFractionDigits: 1}) + ' pp';

function sharesOf(counts) {
  const total = SYSTEMS.reduce((sum, system) => sum + counts[system], 0);
  return Object.fromEntries(SYSTEMS.map(system => [system, counts[system] / total]));
}

function bar(share, kind) {
  return `<div class="bar ${kind}"><i style="width:${share * 220}%;max-width:85%"></i>${percent(share)}</div>`;
}

function showComparison(data) {
  const papers = data.papers[element('labels').value][element('estimate').value];
  const recordName = element('source').value;
  const record = sharesOf(data.records[recordName]);
  const total = SYSTEMS.reduce((sum, system) => sum + data.records[recordName][system], 0);
  element('lead').textContent = text.lead(percent(papers.edge), percent(record.edge), text.records[recordName], papers.edge < record.edge);
  element('paper-legend').textContent = text.papers;
  element('record-legend').textContent = `${text.records[recordName]} · ${total.toLocaleString(locale)} ${text.entries}`;
  element('chart').innerHTML = SYSTEMS.map(system => `<div class="row"><strong>${text.systems[system]}</strong><div>${bar(papers[system], 'research')}${bar(record[system], 'record')}</div><span class="gap">${points(record[system] - papers[system])}</span></div>`).join('');
}

function direction(share, reference) {
  if (percent(share) === percent(reference)) return text.equal;
  return share > reference ? text.larger : text.smaller;
}

function showPortfolio(data) {
  const counts = Object.fromEntries(SYSTEMS.map(system => [system, Math.max(0, Number(element(`count-${system}`).value))]));
  if (!SYSTEMS.some(system => counts[system] > 0)) {
    element('portfolio-summary').textContent = text.empty;
    element('portfolio-result').innerHTML = '';
    return;
  }
  const own = sharesOf(counts), kev = sharesOf(data.records.kev), zero = sharesOf(data.records.project_zero);
  const reverses = system => {
    const answers = [kev, zero].map(record => direction(own[system], record[system]));
    return answers.includes(text.larger) && answers.includes(text.smaller);
  };
  const cell = (system, record) => `<td>${percent(record[system])}<br><small>${direction(own[system], record[system])}</small></td>`;
  element('portfolio-summary').textContent = text.summary(SYSTEMS.filter(reverses).length);
  element('portfolio-result').innerHTML = `<table><thead><tr>${text.headings.map(name => `<th>${name}</th>`).join('')}</tr></thead><tbody>${SYSTEMS.map(system => `<tr${reverses(system) ? ' class="reverses"' : ''}><td><strong>${text.systems[system]}</strong></td><td>${percent(own[system])}</td>${cell(system, kev)}${cell(system, zero)}</tr>`).join('')}</tbody></table>`;
}

async function start() {
  const response = await fetch(element('explorer').dataset.source);
  if (!response.ok) throw new Error(`Data request failed with status ${response.status}`);
  const data = await response.json();
  const example = {edge: 1, iot: 6, browser: 2, os: 4, mobile: 3, client: 1, enterprise: 2, ics: 1};
  element('portfolio').innerHTML = SYSTEMS.map(system => `<label>${text.systems[system]}<input id="count-${system}" type="number" min="0" step="1" inputmode="numeric" value="${example[system]}"></label>`).join('');
  for (const id of ['labels', 'estimate', 'source']) element(id).addEventListener('change', () => showComparison(data));
  element('portfolio').addEventListener('input', () => showPortfolio(data));
  showComparison(data);
  showPortfolio(data);
}

start();
