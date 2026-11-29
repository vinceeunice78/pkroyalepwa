if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const PKState = {
  activeTab: 'hotseats',
  coins: 12500,
  diamonds: 840,
  pkLeftScore: 4200,
  pkRightScore: 3800,
  arenaP1Hp: 100,
  arenaP2Hp: 100,
  arenaLog: 'Ready — Use D-Pad / Move Buttons to execute combos.',
  seats: [
    { id: 1, name: 'CEO Vince', tier: 'ADMIN (Immunity)', icon: '👑', occupied: true },
    { id: 2, name: 'AstoriaQueenBee', tier: 'SVIP2 Onyx Pardus', icon: '🐆', occupied: true },
    { id: 3, name: 'Mod_Viper', tier: 'MOD Snake Tier', icon: '🐍', occupied: true },
    { id: 4, name: 'LionHeart_NY', tier: 'SVIP1 Winged Lion', icon: '🦁', occupied: true },
    { id: 5, name: 'Open Hot Seat', tier: 'Tap to Join', icon: '➕', occupied: false },
    { id: 6, name: 'Open Hot Seat', tier: 'Tap to Join', icon: '➕', occupied: false }
  ],
  pktvStations: [
    { name: 'DQUESTMAFA Live Showcase', category: 'Official Broadcast', status: 'HLS READY' },
    { name: 'PK Royale Rap & Mic Check', category: 'Live Battles', status: 'HLS READY' },
    { name: 'Arcade Fight Replay Channel', category: 'PK Arena 24/7', status: 'HLS READY' }
  ],
  browserUrl: 'https://www.dquestmafatalentagency.net'
};

function updateWalletDisplay() {
  document.getElementById('coin-balance').textContent = PKState.coins.toLocaleString();
  document.getElementById('diamond-balance').textContent = PKState.diamonds.toLocaleString();
}

function renderHotSeats() {
  const seatsHtml = PKState.seats.map(seat => `
    <div class="seat-box ${seat.occupied ? 'occupied' : ''}" onclick="toggleSeat(${seat.id})">
      <div class="seat-avatar">${seat.icon}</div>
      <div class="seat-name">${seat.name}</div>
      <div class="seat-role">${seat.tier}</div>
    </div>
  `).join('');

  return `
    <div class="gloss-card gold-trim">
      <div class="card-header">
        <span class="card-title">🎙️ Multi-Guest Hot Seats Stage</span>
        <span class="live-pill">● LIVE STAGE</span>
      </div>
      <div class="seats-grid">${seatsHtml}</div>
      <div class="btn-row">
        <button class="btn-metallic" onclick="sendGift(100)">🎁 Send Crown (100 Coins)</button>
        <button class="btn-cyan" onclick="speakDragon('Welcome to PK Royale Live Stage!')">🐉 Dragon Intro</button>
      </div>
    </div>

    <div class="gloss-card">
      <div class="card-header">
        <span class="card-title">🛡️ 5-Tier Platform Hierarchy</span>
      </div>
      <p style="font-size:0.8rem; line-height:1.5; color:#374151;">
        <strong>1.</strong> Live Hosts &nbsp;|&nbsp;
        <strong>2.</strong> Mods (🐍 Snake) &nbsp;|&nbsp;
        <strong>3.</strong> SVIP1 (🦁 Winged Lion) &nbsp;|&nbsp;
        <strong>4.</strong> SVIP2 (🐆 Onyx Pardus — 9 Perks) &nbsp;|&nbsp;
        <strong>5.</strong> Administration (👑 Owner Full Immunity)
      </p>
    </div>
  `;
}

function renderPKBattles() {
  const total = PKState.pkLeftScore + PKState.pkRightScore;
  const leftPct = Math.round((PKState.pkLeftScore / total) * 100);
  const rightPct = 100 - leftPct;

  return `
    <div class="gloss-card gold-trim">
      <div class="card-header">
        <span class="card-title">⚔️ Live PK Battle Arena</span>
        <span class="live-pill">02:45 LEFT</span>
      </div>
      <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.85rem;">
        <span>👑 CEO Vince</span>
        <span>VS</span>
        <span>🐆 AstoriaQueenBee</span>
      </div>
      <div class="pk-meter">
        <div class="pk-left" style="width:${leftPct}%">${PKState.pkLeftScore.toLocaleString()}</div>
        <div class="pk-right" style="width:${rightPct}%">${PKState.pkRightScore.toLocaleString()}</div>
      </div>
      <div class="btn-row">
        <button class="btn-cyan" onclick="boostPK('left', 250)">⚡ Boost Left (+250)</button>
        <button class="btn-metallic" onclick="boostPK('right', 250)">🔥 Boost Right (+250)</button>
      </div>
    </div>
  `;
}

function renderPKArena() {
  return `
    <div class="gloss-card gold-trim">
      <div class="card-header">
        <span class="card-title">🕹️ PK Arena — Arcade Fighter</span>
        <span class="live-pill">60 FPS DETERMINISTIC</span>
      </div>
      <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:800; font-size:0.8rem;">
        <span>P1 HP: ${PKState.arenaP1Hp}%</span>
        <span>P2 HP: ${PKState.arenaP2Hp}%</span>
      </div>
      <div style="background:#f0f9ff; border:1.5px solid #00e5ff; border-radius:12px; padding:12px; font-size:0.8rem; font-weight:700; margin-bottom:10px;">
        ${PKState.arenaLog}
      </div>
      <div class="btn-row">
        <button class="btn-cyan" onclick="arenaMove('Spear Pull', 18)">⛓️ Spear Pull</button>
        <button class="btn-metallic" onclick="arenaMove('Dragon Uppercut', 24)">🐉 Uppercut</button>
        <button class="btn-cyan" onclick="resetArena()">🔄 Reset</button>
      </div>
    </div>
  `;
}

function renderPKTV() {
  const list = PKState.pktvStations.map(st => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:10px; border:1.5px solid #00e5ff; border-radius:12px; margin-bottom:8px; background:#ffffff;">
      <div>
        <div style="font-weight:800; font-size:0.85rem;">${st.name}</div>
        <div style="font-size:0.72rem; color:#4b5563;">${st.category}</div>
      </div>
      <span class="tier-badge">${st.status}</span>
    </div>
  `).join('');

  return `
    <div class="gloss-card gold-trim">
      <div class="card-header">
        <span class="card-title">📺 PKTV & PKTube Live Channels</span>
        <span class="live-pill">FREE HLS</span>
      </div>
      ${list}
    </div>
  `;
}

function renderPKBrowser() {
  return `
    <div class="gloss-card gold-trim">
      <div class="card-header">
        <span class="card-title">🌐 pk web browser</span>
        <span class="tier-badge">IN-APP</span>
      </div>
      <div class="browser-bar">
        <input id="pk-url-input" class="browser-input" type="url" value="${PKState.browserUrl}" />
        <button class="btn-metallic" onclick="navigatePKBrowser()">Go</button>
      </div>
      <iframe id="pk-browser-frame" class="browser-frame" src="${PKState.browserUrl}" title="pk web browser"></iframe>
    </div>
  `;
}

function toggleSeat(id) {
  const seat = PKState.seats.find(s => s.id === id);
  if (!seat || id <= 4) return;
  seat.occupied = !seat.occupied;
  seat.name = seat.occupied ? 'Guest Host #' + id : 'Open Hot Seat';
  seat.tier = seat.occupied ? 'Live Host' : 'Tap to Join';
  seat.icon = seat.occupied ? '🎤' : '➕';
  renderApp();
}

function sendGift(cost) {
  if (PKState.coins < cost) return;
  PKState.coins -= cost;
  PKState.diamonds += Math.floor(cost / 2);
  updateWalletDisplay();
}

function boostPK(side, points) {
  if (PKState.coins < 50) return;
  PKState.coins -= 50;
  if (side === 'left') PKState.pkLeftScore += points;
  else PKState.pkRightScore += points;
  updateWalletDisplay();
  renderApp();
}

function arenaMove(moveName, dmg) {
  PKState.arenaP2Hp = Math.max(0, PKState.arenaP2Hp - dmg);
  PKState.arenaLog = PKState.arenaP2Hp === 0
    ? `🏆 FINISH HIM! ${moveName} landed — K.O.!`
    : `💥 Executed ${moveName}! Dealt ${dmg}% damage.`;
  renderApp();
}

function resetArena() {
  PKState.arenaP1Hp = 100;
  PKState.arenaP2Hp = 100;
  PKState.arenaLog = 'Round 1 — Fight!';
  renderApp();
}

function navigatePKBrowser() {
  const input = document.getElementById('pk-url-input');
  if (!input) return;
  let url = input.value.trim();
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  PKState.browserUrl = url;
  renderApp();
}

function speakDragon(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 0.85;
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}

function renderApp() {
  const stage = document.getElementById('app-stage');
  if (PKState.activeTab === 'hotseats') stage.innerHTML = renderHotSeats();
  else if (PKState.activeTab === 'pkbattles') stage.innerHTML = renderPKBattles();
  else if (PKState.activeTab === 'pkarena') stage.innerHTML = renderPKArena();
  else if (PKState.activeTab === 'pktv') stage.innerHTML = renderPKTV();
  else if (PKState.activeTab === 'pkbrowser') stage.innerHTML = renderPKBrowser();
}

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    PKState.activeTab = btn.dataset.tab;
    renderApp();
  });
});

updateWalletDisplay();
renderApp();
