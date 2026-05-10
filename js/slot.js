/* =========================================
   SLOT MACHINE MODULE
   =========================================
   Responsibilities:
   - Auth guard overlay
   - Variable bet selection
   - 3-reel spin animation with deceleration
   - Proportional payout calculation
*/

const SYMBOLS = [
  { name: 'diamond', src: 'assets/symbols/diamonds.png', emoji: '💎', payout: 100 },
  { name: 'seven', src: 'assets/symbols/seven.png', emoji: '7️⃣', payout: 50 },
  { name: 'crown', src: 'assets/symbols/crown.png', emoji: '👑', payout: 20 },
  { name: 'bell', src: 'assets/symbols/bells.png', emoji: '🔔', payout: 0 },
  { name: 'cherry', src: 'assets/symbols/cherries.png', emoji: '🍒', payout: 0 },
  { name: 'clover', src: 'assets/symbols/clovers.png', emoji: '🍀', payout: 0 }
];

function initSlotMachine() {
  const reels = [
    document.getElementById('reel1'),
    document.getElementById('reel2'),
    document.getElementById('reel3')
  ];
  const spinBtn = document.getElementById('spin-btn');
  const resultMsg = document.getElementById('result-msg');
  const notEnoughMsg = document.getElementById('not-enough-msg');
  const authOverlay = document.getElementById('auth-overlay');
  const betSelect = document.getElementById('bet-select');

  if (!spinBtn || reels.some(r => !r)) return;

  /* Auth Guard */
  if (!isLoggedIn()) {
    if (authOverlay) authOverlay.classList.remove('hidden');
    spinBtn.disabled = true;
    if (betSelect) betSelect.disabled = true;
    return;
  } else {
    if (authOverlay) authOverlay.classList.add('hidden');
  }

  function getCurrentBet() {
    const val = parseInt(betSelect?.value, 10);
    return Number.isFinite(val) && val > 0 ? val : 10;
  }

  function getRandomSymbol() {
    return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  }

  function renderReelRows(reelEl, currentSym, prevSym, nextSym) {
    if (!reelEl) return;
    const makeRow = (sym) => `
      <div class="reel-row" aria-hidden="true">
        <img src="${sym.src}" alt="${sym.name}" loading="eager"
             onerror="this.parentElement.textContent='${sym.emoji}';this.remove()">
      </div>`;
    reelEl.innerHTML = makeRow(prevSym) + makeRow(currentSym) + makeRow(nextSym);
  }

  /**
   * Payout logic (relative to current bet):
   * 3x Diamond → 100× | 3x Seven → 50× | 3x Crown → 20×
   * Any 2 match → 2×
   */
  function evaluateWin(finalSymbols, currentBet) {
    const [a, b, c] = finalSymbols;
    const allMatch = a.name === b.name && b.name === c.name;

    if (allMatch) {
      if (a.name === 'diamond') return { msg: `🎉 DIAMOND JACKPOT! +${currentBet * 100}`, reward: currentBet * 100 };
      if (a.name === 'seven') return { msg: `🔥 LUCKY SEVEN! +${currentBet * 50}`, reward: currentBet * 50 };
      if (a.name === 'crown') return { msg: `👑 ROYAL WIN! +${currentBet * 20}`, reward: currentBet * 20 };
      return { msg: '3 of a kind! +20', reward: 20 };
    }

    const pairMatch = (a.name === b.name) || (b.name === c.name) || (a.name === c.name);
    if (pairMatch) {
      return { msg: `Nice match! +${currentBet * 2}`, reward: currentBet * 2 };
    }

    return { msg: 'Try again!', reward: 0 };
  }

  spinBtn.addEventListener('click', () => {
    const currentBet = getCurrentBet();
    const credits = getCredits();

    if (credits < currentBet) {
      if (notEnoughMsg) notEnoughMsg.style.display = 'block';
      setTimeout(() => { if (notEnoughMsg) notEnoughMsg.style.display = 'none'; }, 2500);
      return;
    }

    setCredits(credits - currentBet);
    if (resultMsg) resultMsg.textContent = '';
    spinBtn.disabled = true;
    if (betSelect) betSelect.disabled = true;

    const finalSymbols = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()];
    reels.forEach(r => r.classList.add('spinning'));

    const baseDelay = 800;
    const delayIncrement = 600;

    reels.forEach((reel, index) => {
      const stopDelay = baseDelay + (index * delayIncrement);

      const cycleInterval = setInterval(() => {
        renderReelRows(reel, getRandomSymbol(), getRandomSymbol(), getRandomSymbol());
      }, 90);

      setTimeout(() => {
        clearInterval(cycleInterval);
        reel.classList.remove('spinning');

        const cur = finalSymbols[index];
        renderReelRows(reel, cur, getRandomSymbol(), getRandomSymbol());

        if (index === 2) {
          const win = evaluateWin(finalSymbols, currentBet);
          if (resultMsg) resultMsg.textContent = win.msg;
          if (win.reward > 0) setCredits(getCredits() + win.reward);
          spinBtn.disabled = false;
          if (betSelect) betSelect.disabled = false;
        }
      }, stopDelay);
    });
  });
}