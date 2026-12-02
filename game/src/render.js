// Render: every DOM update — the tile hand, the fusion stage, the score
// readouts, the feedback banner, the grimoire, and the two overlays.

const $ = (id) => document.getElementById(id);

export function renderAll(state) {
  $('score').textContent = String(state.score);
  $('round').textContent = `${Math.min(state.attempts + 1, 10)}/10`;
  $('streak').textContent = state.streak > 1 ? `STREAK x${state.streak}` : '—';
  $('fuses').textContent = String(state.grimoire.size);

  const hand = $('hand');
  hand.innerHTML = '';
  state.hand.forEach((tile, i) => {
    const el = document.createElement('button');
    el.className = 'tile' + (tile.fused ? ' fused' : '') + (state.selected.includes(i) ? ' picked' : '');
    el.dataset.index = String(i);
    el.innerHTML = `<span class="key">${i + 1}</span><span class="word">${tile.text}</span>`;
    el.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('alchemy:pick', { detail: i }));
    });
    hand.appendChild(el);
  });

  const [a, b] = state.selected;
  $('slot-a').textContent = a === undefined ? '?' : state.hand[a].text;
  $('slot-b').textContent = b === undefined ? '?' : state.hand[b].text;
  $('slot-a').classList.toggle('filled', a !== undefined);
  $('slot-b').classList.toggle('filled', b !== undefined);
  const result = $('fuse-result');
  if (state.lastFuse) {
    result.textContent = state.lastFuse.word;
    result.classList.add('show');
  } else {
    result.textContent = '?';
    result.classList.remove('show');
  }

  const banner = $('feedback');
  banner.textContent = state.feedback;
  banner.className = 'banner ' + (state.feedbackKind || '');

  const grim = $('grimoire');
  grim.innerHTML = state.grimoire.size === 0
    ? '<li class="empty">No fusions yet — fuse two tiles to open the book.</li>'
    : [...state.grimoire].map((w) => `<li>${w}</li>`).join('');

  $('menu').classList.toggle('hidden', state.phase !== 'menu');
  $('end').classList.toggle('hidden', state.phase !== 'over');
  if (state.phase === 'over') {
    $('final-score').textContent = String(state.score);
    const best = [...state.best].sort((x, y) => y.points - x.points).slice(0, 5);
    $('best-list').innerHTML = best.length === 0
      ? '<li>No fusions this game — the crucible stays cold.</li>'
      : best.map((entry, i) => `<li><span class="pos"> ${i + 1}.</span> ${entry.word} <span class="pts">+${entry.points}</span></li>`).join('');
    $('end-sub').textContent = state.grimoire.size === 0
      ? 'Not a single compound. The words were there — try again.'
      : `You forged ${state.grimoire.size} compound word${state.grimoire.size === 1 ? '' : 's'} in 10 rounds.`;
  }
}

export function flashFuse() {
  const stage = $('stage');
  stage.classList.remove('flash');
  void stage.offsetWidth;
  stage.classList.add('flash');
}
