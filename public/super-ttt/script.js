/* ============================================================
   Super Tic Tac Toe — Neon Ultra
   Vanilla JS. No frameworks.
   Modules: state, themes, audio, ai, render, game, ui, confetti
============================================================ */

(() => {
'use strict';

// ---------- THEMES ----------
const THEMES = [
  { id:'classic',      name:'Classic',       x:'X',   o:'O' },
  { id:'cats-dogs',    name:'Cats vs Dogs',  x:'🐱', o:'🐶' },
  { id:'sun-moon',     name:'Sun vs Moon',   x:'☀️', o:'🌙' },
  { id:'fire-water',   name:'Fire vs Water', x:'🔥', o:'💧' },
  { id:'ninja-pirate', name:'Ninja vs Pirate', x:'🥷', o:'🏴‍☠️' },
  { id:'alien-robot',  name:'Alien vs Robot',x:'👽', o:'🤖' },
  { id:'emoji',        name:'Emoji',         x:'😎', o:'🤩' },
  { id:'hearts-stars', name:'Hearts vs Stars', x:'❤️', o:'⭐' },
];

// ---------- STATE ----------
const state = {
  mode: 'pvp',                 // 'pvp' | 'ai'
  difficulty: 'medium',        // 'easy' | 'medium' | 'hard'
  theme: THEMES[0],
  player: 'X',                 // current player
  boards: Array.from({length:9}, () => Array(9).fill(null)),
  miniWinners: Array(9).fill(null), // 'X' | 'O' | 'D' | null
  activeMini: -1,              // -1 = anywhere
  matchWinner: null,           // 'X' | 'O' | 'D' | null
  history: [],                 // { board, cell, player }
  scores: { X:0, O:0, D:0 },
  soundOn: true,
  names: { X:'Player 1', O:'Player 2' },
};

// Winning line combinations for 3x3
const LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

// ---------- AUDIO ----------
// Synth small bleeps via WebAudio. No external assets.
const Audio = (() => {
  let ctx;
  const ensure = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  const tone = (freq, dur=0.12, type='sine', gain=0.06) => {
    if (!state.soundOn) return;
    try {
      const c = ensure();
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(gain, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g).connect(c.destination);
      o.start(); o.stop(c.currentTime + dur);
    } catch(e) {}
  };
  return {
    place:   () => tone(540, .09, 'triangle', .05),
    hover:   () => tone(820, .04, 'sine', .02),
    win:     () => { tone(660,.12,'square',.06); setTimeout(()=>tone(880,.16,'square',.06),120); setTimeout(()=>tone(1040,.22,'square',.06),260); },
    draw:    () => { tone(300,.18,'sawtooth',.05); setTimeout(()=>tone(220,.22,'sawtooth',.05),140); },
    miniWin: () => tone(900, .14, 'triangle', .06),
  };
})();

// ---------- HELPERS ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function symbolFor(p){
  if (!p) return '';
  if (p === 'D') return '–';
  return p === 'X' ? state.theme.x : state.theme.o;
}

function checkWinner(cells){
  for (const [a,b,c] of LINES){
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) return cells[a];
  }
  if (cells.every(Boolean)) return 'D';
  return null;
}

function legalMoves(){
  // Returns [{b,c}] of legal moves under current activeMini constraint.
  const out = [];
  const boardsToCheck = (state.activeMini === -1 || state.miniWinners[state.activeMini])
    ? [0,1,2,3,4,5,6,7,8].filter(b => !state.miniWinners[b])
    : [state.activeMini];
  for (const b of boardsToCheck){
    for (let c=0; c<9; c++){
      if (!state.boards[b][c]) out.push({b,c});
    }
  }
  return out;
}

// ---------- AI ----------
const AI = (() => {
  function evaluateMove(b, c, player){
    // Heuristic for medium/hard.
    const opp = player === 'X' ? 'O' : 'X';
    let score = 0;
    const mini = state.boards[b].slice();
    mini[c] = player;
    const win = checkWinner(mini);
    if (win === player) score += 30;       // wins mini
    if (c === 4) score += 2;                // center cell
    if ([0,2,6,8].includes(c)) score += 1;  // corner
    // Sending opponent to a finished board = free move = bad
    const target = c;
    if (state.miniWinners[target]) score -= 8;
    // Sending opponent to a board where they can immediately win = bad
    const oppTarget = state.boards[target] || [];
    if (oppTarget && !state.miniWinners[target]){
      for (let i=0;i<9;i++){
        if (!oppTarget[i]){
          const sim = oppTarget.slice(); sim[i] = opp;
          if (checkWinner(sim) === opp){ score -= 12; break; }
        }
      }
    }
    // Winning a mini that completes super line = huge
    if (win === player){
      const sim = state.miniWinners.slice(); sim[b] = player;
      if (checkWinner(sim) === player) score += 1000;
    }
    return score;
  }

  function pickMove(){
    const moves = legalMoves();
    if (!moves.length) return null;
    if (state.difficulty === 'easy'){
      return moves[Math.floor(Math.random()*moves.length)];
    }
    // Score moves; hard = best, medium = mix of best + randomness
    const scored = moves.map(m => ({ ...m, s: evaluateMove(m.b, m.c, state.player) }));
    scored.sort((a,b) => b.s - a.s);
    if (state.difficulty === 'hard') return scored[0];
    // medium: top 3 random
    const pool = scored.slice(0, Math.min(3, scored.length));
    return pool[Math.floor(Math.random()*pool.length)];
  }

  return { pickMove };
})();

// ---------- RENDER ----------
function buildBoard(){
  const root = $('#superBoard');
  root.innerHTML = '';
  for (let b=0; b<9; b++){
    const mini = document.createElement('div');
    mini.className = 'mini';
    mini.dataset.b = b;
    for (let c=0; c<9; c++){
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.b = b; cell.dataset.c = c;
      cell.addEventListener('click', onCellClick);
      cell.addEventListener('mouseenter', () => Audio.hover());
      mini.appendChild(cell);
    }
    root.appendChild(mini);
  }
}

function render(){
  // Cells & mini win marks
  const minis = $$('#superBoard .mini');
  minis.forEach((mini, b) => {
    // active highlight
    const allowAnywhere = state.activeMini === -1 || state.miniWinners[state.activeMini];
    const isActive = !state.matchWinner && !state.miniWinners[b] &&
      (allowAnywhere || state.activeMini === b);
    mini.classList.toggle('active', isActive);
    mini.classList.toggle('inactive', !isActive && !state.miniWinners[b]);
    mini.classList.toggle('won', !!state.miniWinners[b]);

    // remove old win mark
    const old = mini.querySelector('.mini-won-mark');
    if (old) old.remove();

    // Cells
    const cells = mini.querySelectorAll('.cell');
    cells.forEach((cell, c) => {
      const v = state.boards[b][c];
      cell.textContent = v ? symbolFor(v) : '';
      cell.classList.toggle('x', v === 'X');
      cell.classList.toggle('o', v === 'O');
      cell.classList.toggle('taken', !!v);
    });

    if (state.miniWinners[b]){
      const mark = document.createElement('div');
      const w = state.miniWinners[b];
      mark.className = 'mini-won-mark ' + (w === 'X' ? 'x' : w === 'O' ? 'o' : 'd');
      mark.textContent = w === 'D' ? 'DRAW' : symbolFor(w);
      mini.appendChild(mark);
    }
  });

  // Turn indicator
  $('#turnName').textContent = state.names[state.player];
  $('#turnSym').textContent = symbolFor(state.player);
  $('#turnIndicator').classList.toggle('o', state.player === 'O');

  // Scoreboard
  $('#winsX').textContent = state.scores.X;
  $('#winsO').textContent = state.scores.O;
  $('#winsD').textContent = state.scores.D;
  $('#nameX').textContent = state.names.X;
  $('#nameO').textContent = state.names.O;
  $('#symXmini').textContent = symbolFor('X');
  $('#symOmini').textContent = symbolFor('O');

  // History
  const list = $('#historyList');
  list.innerHTML = '';
  state.history.forEach((m, i) => {
    const li = document.createElement('li');
    li.textContent = `${state.names[m.player]} (${symbolFor(m.player)}) → board ${m.board+1}, cell ${m.cell+1}`;
    list.appendChild(li);
  });
}

// ---------- GAME ----------
function onCellClick(e){
  if (state.matchWinner) return;
  const b = +e.currentTarget.dataset.b;
  const c = +e.currentTarget.dataset.c;
  if (!isLegal(b, c)) return;
  if (state.mode === 'ai' && state.player === 'O') return; // AI plays O
  makeMove(b, c);
  // AI move
  if (state.mode === 'ai' && !state.matchWinner && state.player === 'O'){
    setTimeout(aiTurn, 380);
  }
}

function isLegal(b, c){
  if (state.boards[b][c]) return false;
  if (state.miniWinners[b]) return false;
  const allowAnywhere = state.activeMini === -1 || state.miniWinners[state.activeMini];
  if (!allowAnywhere && state.activeMini !== b) return false;
  return true;
}

function makeMove(b, c){
  state.boards[b][c] = state.player;
  state.history.push({ board:b, cell:c, player: state.player });
  Audio.place();

  // Check mini winner
  const mw = checkWinner(state.boards[b]);
  if (mw){
    state.miniWinners[b] = mw;
    if (mw !== 'D') Audio.miniWin();
    // Check overall winner
    const overall = checkWinner(state.miniWinners.map(v => v === 'D' ? null : v));
    if (overall){
      endMatch(overall);
      return;
    }
    // Check overall draw
    if (state.miniWinners.every(Boolean)){
      endMatch('D');
      return;
    }
  }

  // Set next active mini = target cell index
  state.activeMini = c;
  // Swap player
  state.player = state.player === 'X' ? 'O' : 'X';
  render();
}

function aiTurn(){
  if (state.matchWinner) return;
  const move = AI.pickMove();
  if (!move) return;
  makeMove(move.b, move.c);
}

function endMatch(winner){
  state.matchWinner = winner;
  state.scores[winner] = (state.scores[winner] || 0) + 1;
  render();
  if (winner === 'D'){
    Audio.draw();
    showWinner('Draw!', "It's a tie — well played.");
  } else {
    Audio.win();
    showWinner(`${state.names[winner]} wins!`, `Claimed the match as ${symbolFor(winner)}`);
    launchConfetti();
  }
}

function restartGame(){
  state.boards = Array.from({length:9}, () => Array(9).fill(null));
  state.miniWinners = Array(9).fill(null);
  state.activeMini = -1;
  state.player = 'X';
  state.matchWinner = null;
  state.history = [];
  hideWinner();
  render();
}

function resetMatch(){
  state.scores = { X:0, O:0, D:0 };
  restartGame();
}

function undo(){
  if (state.matchWinner) return;
  if (!state.history.length) return;
  // If vs AI and last two moves were P->AI, undo both
  const steps = (state.mode === 'ai' && state.history.length >= 2 && state.history[state.history.length-1].player === 'O') ? 2 : 1;
  for (let i=0; i<steps; i++){
    const last = state.history.pop();
    if (!last) break;
    state.boards[last.board][last.cell] = null;
    state.miniWinners[last.board] = checkWinner(state.boards[last.board]);
    state.activeMini = state.history.length ? state.history[state.history.length-1].cell : -1;
    state.player = last.player;
  }
  render();
}

// ---------- UI: themes, settings, overlay ----------
function renderThemes(){
  const root = $('#themeCarousel');
  root.innerHTML = '';
  THEMES.forEach(t => {
    const el = document.createElement('div');
    el.className = 'theme' + (t.id === state.theme.id ? ' active' : '');
    el.innerHTML = `<div class="icons"><span>${t.x}</span><span>${t.o}</span></div><div class="name">${t.name}</div>`;
    el.addEventListener('click', () => {
      state.theme = t;
      document.body.dataset.theme = t.id;
      renderThemes();
      render();
      Audio.hover();
    });
    root.appendChild(el);
  });
}

function bindSeg(id, key, onChange){
  const root = document.getElementById(id);
  root.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    root.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state[key] = btn.dataset.val;
    onChange && onChange();
  });
}

function showWinner(title, sub){
  $('#winnerTitle').textContent = title;
  $('#winnerSub').textContent = sub;
  $('#winnerOverlay').classList.remove('hidden');
}
function hideWinner(){
  $('#winnerOverlay').classList.add('hidden');
  stopConfetti();
}

// ---------- CONFETTI ----------
let confettiHandle = null;
function launchConfetti(){
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
  resize();
  const colors = ['#ff3ea5','#3ef0ff','#a87bff','#ffd166','#7CFFB2'];
  const parts = Array.from({length: 120}, () => ({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*canvas.height,
    vx: (Math.random()-0.5)*2,
    vy: 2 + Math.random()*3,
    s: 4 + Math.random()*6,
    c: colors[Math.floor(Math.random()*colors.length)],
    r: Math.random()*Math.PI,
    vr: (Math.random()-0.5)*0.2,
  }));
  const tick = () => {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s/2, -p.s/2, p.s, p.s);
      ctx.restore();
      if (p.y > canvas.height + 20){ p.y = -20; p.x = Math.random()*canvas.width }
    });
    confettiHandle = requestAnimationFrame(tick);
  };
  cancelAnimationFrame(confettiHandle);
  tick();
  // auto stop after 6s
  setTimeout(stopConfetti, 6000);
}
function stopConfetti(){
  cancelAnimationFrame(confettiHandle);
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  ctx && ctx.clearRect(0,0,canvas.width,canvas.height);
}

// ---------- INIT ----------
function init(){
  // Intro
  setTimeout(() => {
    $('#intro').classList.add('gone');
    $('#app').classList.remove('hidden');
    setTimeout(() => $('#intro').remove(), 700);
  }, 1400);

  document.body.dataset.theme = state.theme.id;
  buildBoard();
  renderThemes();
  render();

  bindSeg('modeSel', 'mode', () => {
    $('#diffWrap').style.display = state.mode === 'ai' ? '' : 'none';
  });
  bindSeg('diffSel', 'difficulty');

  $('#p1name').addEventListener('input', e => { state.names.X = e.target.value || 'Player 1'; render(); });
  $('#p2name').addEventListener('input', e => { state.names.O = e.target.value || 'Player 2'; render(); });

  $('#startBtn').addEventListener('click', () => {
    restartGame();
    $('#settings').classList.add('hidden');
  });
  $('#resetMatchBtn').addEventListener('click', resetMatch);
  $('#restartBtn').addEventListener('click', restartGame);
  $('#undoBtn').addEventListener('click', undo);
  $('#historyToggle').addEventListener('click', () => $('#historyPanel').classList.toggle('hidden'));
  $('#settingsToggle').addEventListener('click', () => $('#settings').classList.toggle('hidden'));
  $('#soundToggle').addEventListener('click', e => {
    state.soundOn = !state.soundOn;
    e.currentTarget.textContent = state.soundOn ? '🔊' : '🔇';
  });
  $('#winRestart').addEventListener('click', () => { restartGame(); });
  $('#winClose').addEventListener('click', hideWinner);

  // Default: settings open initially so user can configure
  $('#settings').classList.remove('hidden');
  $('#diffWrap').style.display = state.mode === 'ai' ? '' : 'none';
}

document.addEventListener('DOMContentLoaded', init);

})();