/**
 * Target numbers scored in the Cricket game (in descending board order, ending with Bull).
 * @type {ReadonlyArray<number>}
 */
const TARGET_NUMBERS = Object.freeze([20, 19, 18, 17, 16, 15, 25]);

/** Target number identifier representing a zero-point turn. */
const TARGET_NUMBER_ZERO = 0;

/**
 * Display labels for each target number.
 * @type {Readonly<Record<number, string>>}
 */
const TARGET_LABELS = Object.freeze({
  20: "20",
  19: "19",
  18: "18",
  17: "17",
  16: "16",
  15: "15",
  25: "Bull"
});

/** Minimum number of players required to start a game. */
const MIN_REQUIRED_PLAYERS = 2;

/** Initial number of player input rows shown on the setup screen. */
const INITIAL_PLAYER_INPUT_COUNT = 2;

/** Maximum character length for player initials. */
const MAX_INITIALS_LENGTH = 3;

/** Number of hits required to close a target number. */
const HITS_TO_CLOSE = 3;

/** Hit count threshold for registering a consecutive double sequence. */
const CONSECUTIVE_DOUBLE_COUNT = 2;

/** Hit count threshold for registering a consecutive triple sequence. */
const CONSECUTIVE_TRIPLE_COUNT = 3;

/** Points penalized on opponents for a standard Shanghai. */
const SHANGHAI_POINTS_STANDARD = 50;

/** Points penalized on opponents for a shifted (alternative) Shanghai. */
const SHANGHAI_POINTS_ALT = 25;

/** Penalty points inflicted on unfinished opponents when a player completes the grid. */
const GRID_COMPLETION_BONUS_PENALTY = 50;

/** Maximum number of history entries displayed in condensed view. */
const MAX_CONDENSED_HISTORY_COUNT = 30;

/** Duration in milliseconds for score and hit cell flash animations. */
const FLASH_ANIMATION_DURATION_MS = 650;

/** Haptic vibration duration in milliseconds for standard hits. */
const VIBRATION_HIT_MS = 25;

/** Haptic vibration pattern for closing a target number. */
const VIBRATION_CLOSE_PATTERN = Object.freeze([40, 50, 40]);

/** Haptic vibration pattern for Shanghai or penalty strikes. */
const VIBRATION_PENALTY_PATTERN = Object.freeze([60, 40, 60]);

/** Haptic vibration pattern for a zero-point turn. */
const VIBRATION_ZERO_PATTERN = Object.freeze([30, 40, 70]);

/** Haptic vibration pattern on match victory. */
const VIBRATION_VICTORY_PATTERN = Object.freeze([100, 80, 100, 80, 200]);

/** CSS column width for the frozen targets column. */
const GRID_TARGET_COLUMN_WIDTH = "56px";

/** CSS minimum column width for each player column. */
const GRID_PLAYER_COLUMN_MIN_WIDTH = "80px";

/** Geometry constants for the flat Cricket dartboard emblem SVG. */
const DARTBOARD_GEOMETRY = Object.freeze({
  VIEWBOX_SIZE: 128,
  CENTER: 64,
  BOARD_RADIUS: 60,
  DOUBLE_OUTER: 54,
  DOUBLE_INNER: 47,
  TRIPLE_OUTER: 34,
  TRIPLE_INNER: 27,
  OUTER_BULL: 10,
  INNER_BULL: 5,
  TOTAL_SECTORS: 20,
  DEGREES_PER_SECTOR: 18,
  HALF_SECTOR_DEG: 9,
  TOP_ANGLE_OFFSET_DEG: -90
});

/**
 * Cricket sector definitions by standard dartboard clockwise index from 12 o'clock (20).
 * @type {ReadonlyArray<{index: number, color: string}>}
 */
const CRICKET_DARTBOARD_SECTORS = Object.freeze([
  { index: 0, color: "#dc5648" },  // 20
  { index: 2, color: "#dc5648" },  // 18
  { index: 7, color: "#34a86e" },  // 15
  { index: 9, color: "#34a86e" },  // 17
  { index: 11, color: "#34a86e" }, // 19
  { index: 13, color: "#34a86e" }  // 16
]);

/**
 * Uniform Lucide-style line icon set (16px, 1.5px stroke, inherits currentColor).
 * @type {Readonly<Record<string, string>>}
 */
const ICONS = Object.freeze({
  bookOpen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  history: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
  undo: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>`,
  close: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  clownFace: `<svg class="zero-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12.5" r="6.5"/><path d="M7 8.3C3.8 7.6 3.2 10.2 4.5 11.4 3.1 12.6 3.8 15.2 5.8 14.3"/><path d="M17 8.3c3.2-.7 3.8 1.9 2.5 3.1 1.4 1.2.7 3.8-1.3 2.9"/><circle cx="9.7" cy="10.2" r="0.8" fill="currentColor" stroke="none"/><circle cx="14.3" cy="10.2" r="0.8" fill="currentColor" stroke="none"/><circle class="clown-nose" cx="12" cy="12.8" r="1.6"/><path d="M9.2 15.5q2.8 2 5.6 0"/></svg>`
});

/** @type {WakeLockSentinel|null} Active screen wake lock instance */
let wakeLock = null;

/**
 * Triggers haptic vibration feedback if supported by the browser/device.
 * @param {number|ReadonlyArray<number>} pattern - Vibration duration or array pattern.
 * @returns {void}
 */
function triggerHapticFeedback(pattern) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(/** @type {number[]} */ (pattern));
    } catch (_) {
      // Ignore devices/browsers that block vibrate
    }
  }
}

/**
 * Requests a screen wake lock to keep the device display active during gameplay.
 * @returns {Promise<void>}
 */
async function requestWakeLock() {
  if (typeof navigator !== "undefined" && "wakeLock" in navigator) {
    try {
      wakeLock = await navigator.wakeLock.request("screen");
    } catch (_) {
      // Ignore wakeLock failures (e.g. low battery mode)
    }
  }
}

/**
 * Releases the active screen wake lock.
 * @returns {void}
 */
function releaseWakeLock() {
  if (wakeLock) {
    wakeLock.release().catch(() => {});
    wakeLock = null;
  }
}

/** @type {HTMLElement} Main application container */
const app = document.getElementById("app");
/** @type {HTMLElement} Victory modal backdrop container */
const winModal = document.getElementById("winModal");
/** @type {HTMLElement} Victory modal title element */
const winTitle = document.getElementById("winTitle");
/** @type {HTMLElement} Victory modal subtitle element */
const winSubtitle = document.getElementById("winSubtitle");
/** @type {HTMLElement} Victory modal ranking list container */
const winRanking = document.getElementById("winRanking");
/** @type {HTMLElement} Victory modal board-review close button */
const winClose = document.getElementById("winClose");
/** @type {HTMLElement|null} Victory modal top-right dismiss button */
const winDismiss = document.getElementById("winDismiss");
/** @type {HTMLElement|null} Victory modal new game button */
const winNewGame = document.getElementById("winNewGame");
/** @type {HTMLElement|null} Rules modal backdrop container */
const rulesModal = document.getElementById("rulesModal");
/** @type {HTMLElement|null} Rules modal close button */
const rulesClose = document.getElementById("rulesClose");
/** @type {HTMLElement|null} Rules modal confirmation button */
const rulesGotIt = document.getElementById("rulesGotIt");

/**
 * Opens the rules modal and triggers tactile feedback.
 * @returns {void}
 */
function openRulesModal() {
  if (rulesModal) {
    rulesModal.classList.remove("hidden");
    triggerHapticFeedback(VIBRATION_HIT_MS);
  }
}

/**
 * Closes the rules modal.
 * @returns {void}
 */
function closeRulesModal() {
  if (rulesModal) {
    rulesModal.classList.add("hidden");
  }
}

/**
 * Closes the victory modal without resetting the finished board.
 * @returns {void}
 */
function closeWinModal() {
  if (winModal) {
    winModal.classList.add("hidden");
  }
}

if (rulesClose) rulesClose.addEventListener("click", closeRulesModal);
if (rulesGotIt) rulesGotIt.addEventListener("click", closeRulesModal);
if (rulesModal) {
  rulesModal.addEventListener("click", (event) => {
    if (event.target === rulesModal) closeRulesModal();
  });
}

if (winClose) winClose.addEventListener("click", closeWinModal);
if (winDismiss) winDismiss.addEventListener("click", closeWinModal);
if (winModal) {
  winModal.addEventListener("click", (event) => {
    if (event.target === winModal) closeWinModal();
  });
}
if (winNewGame) {
  winNewGame.addEventListener("click", () => {
    releaseWakeLock();
    closeWinModal();
    renderStart();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRulesModal();
    closeWinModal();
  }
});

/**
 * @typedef {Object} Player
 * @property {number} id - Unique identifier for the player.
 * @property {string} initials - Player initials (up to 3 uppercase characters).
 * @property {number} score - Current penalty score of the player.
 * @property {Record<number, number>} hits - Number of hits recorded per target number.
 * @property {number} zeros - Count of zero-point turns scored.
 * @property {number} doubles - Count of double-hit sequences scored.
 * @property {number} triples - Count of triple-hit sequences scored.
 */

/**
 * @typedef {Object} ActionLogEntry
 * @property {string} message - Description of the action.
 * @property {string} time - Formatted timestamp (HH:MM).
 */

/**
 * @typedef {Object} FlashCell
 * @property {number} playerId - Identifier of the penalized player.
 * @property {number} num - Target number associated with the penalty.
 */

/**
 * @typedef {Object} LastHitTracker
 * @property {number|null} playerId - Player identifier of the last action.
 * @property {number|null} targetNumber - Target number of the last action.
 * @property {number} count - Consecutive hit count for that target.
 */

/**
 * @typedef {Object} GameState
 * @property {Player[]} players - Active players in the match.
 * @property {Array<Object>} history - Undo stack storing previous state snapshots.
 * @property {boolean} gameActive - Flag indicating if a game is currently in progress.
 * @property {ActionLogEntry[]} actionLog - Chronological log of game events.
 * @property {boolean} showHistory - Visibility toggle for the action history drawer.
 * @property {boolean} showAllHistory - Toggle to display all or condensed history items.
 * @property {FlashCell[]} flashCells - List of cells scheduled for penalty flash animation.
 * @property {number[]} flashScores - List of player IDs whose score cards should flash.
 * @property {LastHitTracker} lastHit - Tracker for consecutive hits to detect doubles and triples.
 */

/** @type {GameState} Central application state */
const state = {
  players: [],
  history: [],
  gameActive: false,
  actionLog: [],
  showHistory: false,
  showAllHistory: false,
  flashCells: [],
  flashScores: [],
  lastHit: { playerId: null, targetNumber: null, count: 0 }
};

/**
 * Creates and initializes a new Player object.
 * @param {number} id - Unique player identifier.
 * @param {string} initials - Player initials.
 * @returns {Player} Newly instantiated player object.
 */
function createPlayer(id, initials) {
  /** @type {Record<number, number>} */
  const hits = {};
  TARGET_NUMBERS.forEach(targetNum => { hits[targetNum] = 0; });
  return { id, initials, score: 0, hits, zeros: 0, doubles: 0, triples: 0 };
}

/**
 * Creates a deep clone of a serializable object.
 * @template T
 * @param {T} obj - Object to clone.
 * @returns {T} Cloned copy of the object.
 */
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Determines whether a player has closed a specific target number.
 * @param {Player} player - Player to inspect.
 * @param {number} targetNumber - Target number to check.
 * @returns {boolean} True if the player hit the target 3 or more times.
 */
function isClosed(player, targetNumber) {
  return (player.hits[targetNumber] || 0) >= HITS_TO_CLOSE;
}

/**
 * Determines whether a player has closed all target numbers on the board.
 * @param {Player} player - Player to inspect.
 * @returns {boolean} True if all target numbers are closed.
 */
function isComplete(player) {
  return TARGET_NUMBERS.every(targetNum => isClosed(player, targetNum));
}

/**
 * Determines whether a target number is closed by all active players ("dead").
 * @param {number} targetNumber - Target number to check.
 * @returns {boolean} True if all players have closed this target number.
 */
function isNumberDead(targetNumber) {
  return state.players.length > 0 && state.players.every(player => isClosed(player, targetNumber));
}

/**
 * Saves a snapshot of current game state onto the history stack for undo operations.
 * @returns {void}
 */
function pushHistory() {
  state.history.push(deepClone({
    players: state.players,
    gameActive: state.gameActive,
    actionLog: state.actionLog,
    showHistory: state.showHistory,
    showAllHistory: state.showAllHistory,
    lastHit: state.lastHit
  }));
}

/**
 * Restores the previous game state from the undo history stack.
 * @returns {void}
 */
function undoLast() {
  if (state.history.length === 0) return;
  const previousState = state.history.pop();
  state.players = previousState.players;
  state.gameActive = previousState.gameActive;
  state.actionLog = previousState.actionLog || [];
  state.showHistory = Boolean(previousState.showHistory);
  state.showAllHistory = Boolean(previousState.showAllHistory);
  state.lastHit = previousState.lastHit || { playerId: null, targetNumber: null, count: 0 };
  triggerHapticFeedback(VIBRATION_HIT_MS);
  renderGame();
}

/**
 * Initializes and starts a new game with the given list of player initials.
 * @param {string[]} initialsList - Array of player initials.
 * @returns {void}
 */
function startGame(initialsList) {
  state.players = initialsList.map((initials, index) => createPlayer(index + 1, initials));
  state.history = [];
  state.gameActive = true;
  state.actionLog = [];
  state.showHistory = false;
  state.showAllHistory = false;
  state.flashCells = [];
  state.flashScores = [];
  state.lastHit = { playerId: null, targetNumber: null, count: 0 };
  requestWakeLock();
  triggerHapticFeedback(VIBRATION_CLOSE_PATTERN);
  renderGame({ animateLayout: true });
}

/**
 * Adds a new entry to the action log with the current timestamp.
 * @param {string} message - Action message description.
 * @returns {void}
 */
function addLog(message) {
  state.actionLog.unshift({
    message,
    time: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
  });
}

/**
 * Applies Shanghai penalty points to all opponents of a given player.
 * @param {number} playerId - Identifier of the scoring player.
 * @param {number} points - Penalty points to inflict on each opponent.
 * @param {string} label - Display label for the Shanghai event.
 * @returns {void}
 */
function applyShanghai(playerId, points, label) {
  if (!state.gameActive) return;

  const player = state.players.find(candidate => candidate.id === playerId);
  if (!player) return;

  pushHistory();

  // Reset consecutive streak on Shanghai
  state.lastHit = { playerId, targetNumber: -1, count: 0 };

  /** @type {string[]} */
  const targetNames = [];
  state.players.forEach(otherPlayer => {
    if (otherPlayer.id !== player.id) {
      otherPlayer.score += points;
      targetNames.push(otherPlayer.initials);
      state.flashScores.push(otherPlayer.id);
    }
  });

  if (targetNames.length > 0) {
    addLog(`${player.initials} ${label} (+${points} à ${targetNames.join(", ")})`);
    triggerHapticFeedback(VIBRATION_PENALTY_PATTERN);
  }

  renderGame();
  checkVictory();
}

/**
 * Handles a zero-point turn for a specific player.
 * @param {number} playerId - Identifier of the player scoring zero.
 * @returns {void}
 */
function handleZero(playerId) {
  if (!state.gameActive) return;
  const player = state.players.find(candidate => candidate.id === playerId);
  if (!player) return;

  pushHistory();

  player.zeros += 1;
  state.lastHit = { playerId, targetNumber: TARGET_NUMBER_ZERO, count: 1 };
  state.flashCells.push({ playerId, num: TARGET_NUMBER_ZERO });

  addLog(`${player.initials} tour à 0`);
  triggerHapticFeedback(VIBRATION_ZERO_PATTERN);
  renderGame();
}

/**
 * Handles a dart hit event for a specific player on a target number.
 * Implements Cut-throat rules: if closed, scores penalty on opponents who have not closed it.
 * Tracks consecutive hits to compute doubles and triples accurately.
 * @param {number} playerId - Identifier of the player registering the hit.
 * @param {number} targetNumber - Hit target number.
 * @returns {void}
 */
function handleHit(playerId, targetNumber) {
  if (!state.gameActive) return;
  if (isNumberDead(targetNumber)) return;

  const player = state.players.find(candidate => candidate.id === playerId);
  if (!player) return;

  const wasComplete = isComplete(player);
  const alreadyClosed = isClosed(player, targetNumber);

  pushHistory();

  // Track doubles and triples sequence
  if (state.lastHit && state.lastHit.playerId === playerId && state.lastHit.targetNumber === targetNumber) {
    state.lastHit.count += 1;
    if (state.lastHit.count === CONSECUTIVE_DOUBLE_COUNT) {
      player.doubles += 1;
    } else if (state.lastHit.count === CONSECUTIVE_TRIPLE_COUNT) {
      player.doubles = Math.max(0, player.doubles - 1);
      player.triples += 1;
    }
  } else {
    state.lastHit = { playerId, targetNumber, count: 1 };
  }

  if (!alreadyClosed) {
    const nextHit = Math.min(HITS_TO_CLOSE, player.hits[targetNumber] + 1);
    player.hits[targetNumber] = nextHit;
    addLog(`${player.initials} touche ${TARGET_LABELS[targetNumber]} (${nextHit}/${HITS_TO_CLOSE})`);
    if (nextHit === HITS_TO_CLOSE) {
      triggerHapticFeedback(VIBRATION_CLOSE_PATTERN);
    } else {
      triggerHapticFeedback(VIBRATION_HIT_MS);
    }
  } else {
    // Cut-throat rule: penalize opponents who have not closed this target
    /** @type {string[]} */
    const targetNames = [];
    state.players.forEach(otherPlayer => {
      if (otherPlayer.id !== player.id && !isClosed(otherPlayer, targetNumber)) {
        otherPlayer.score += targetNumber;
        targetNames.push(otherPlayer.initials);
        state.flashCells.push({ playerId: otherPlayer.id, num: targetNumber });
        state.flashScores.push(otherPlayer.id);
      }
    });
    if (targetNames.length > 0) {
      addLog(`${player.initials} pénalise ${targetNames.join(", ")} (+${targetNumber})`);
      triggerHapticFeedback(VIBRATION_PENALTY_PATTERN);
    }
  }

  const nowComplete = isComplete(player);
  if (!wasComplete && nowComplete) {
    // House rule: completion penalty for all opponents who have not finished their grid
    /** @type {string[]} */
    const unfinishedOpponents = [];
    state.players.forEach(otherPlayer => {
      if (otherPlayer.id !== player.id && !isComplete(otherPlayer)) {
        otherPlayer.score += GRID_COMPLETION_BONUS_PENALTY;
        unfinishedOpponents.push(otherPlayer.initials);
        state.flashScores.push(otherPlayer.id);
      }
    });
    if (unfinishedOpponents.length > 0) {
      addLog(`${player.initials} ferme la grille (+${GRID_COMPLETION_BONUS_PENALTY} à ${unfinishedOpponents.join(", ")})`);
    }
  }

  renderGame();
  checkVictory();
}

/**
 * Checks if the game has ended by verifying if any player has completed all targets.
 * In Cut-throat Cricket, the winner is the player with the lowest score once a grid is closed.
 * Displays final ranking with scores, zeros, doubles, and triples stats.
 * @returns {void}
 */
function checkVictory() {
  const completedPlayers = state.players.filter(player => isComplete(player));
  if (completedPlayers.length === 0) return;

  state.gameActive = false;
  releaseWakeLock();
  triggerHapticFeedback(VIBRATION_VICTORY_PATTERN);

  const lowestScore = Math.min(...state.players.map(player => player.score));
  const winners = state.players.filter(player => player.score === lowestScore);
  if (winners.length === 0) return;

  const winnerNames = winners.map(player => player.initials).join(" & ");
  winTitle.textContent = winnerNames;
  winSubtitle.textContent = `Score le plus bas : ${lowestScore} pts`;

  const ranking = [...state.players].sort((playerA, playerB) => playerA.score - playerB.score);
  winRanking.innerHTML = ranking.map((player, index) => {
    const isWinner = player.score === lowestScore;
    const zeroLabel = player.zeros <= 1 ? "zéro" : "zéros";
    const doubleLabel = player.doubles <= 1 ? "double" : "doubles";
    const tripleLabel = player.triples <= 1 ? "triple" : "triples";
    return `
      <div class="ranking-card ${isWinner ? "is-winner" : ""}">
        <div class="ranking-main">
          <div class="ranking-identity">
            <span class="ranking-rank">${index + 1}</span>
            <span class="ranking-name">${player.initials}</span>
          </div>
          <div class="ranking-score">${player.score}<span class="ranking-unit">pts</span></div>
        </div>
        <div class="ranking-stats">
          <span class="ranking-stat-item"><span class="ranking-stat-value">${player.zeros}</span> ${zeroLabel}</span>
          <span class="ranking-stat-item"><span class="ranking-stat-value">${player.doubles}</span> ${doubleLabel}</span>
          <span class="ranking-stat-item"><span class="ranking-stat-value">${player.triples}</span> ${tripleLabel}</span>
        </div>
      </div>
    `;
  }).join("");

  winModal.classList.remove("hidden");
}

/**
 * Converts polar coordinates (degrees, radius) to SVG Cartesian coordinates.
 * @param {number} center - Center coordinate (cx and cy).
 * @param {number} radius - Distance from center.
 * @param {number} angleDeg - Angle in degrees.
 * @returns {{x: number, y: number}} Cartesian coordinates rounded to 2 decimals.
 */
function polarToCartesian(center, radius, angleDeg) {
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    x: Number((center + radius * Math.cos(angleRad)).toFixed(2)),
    y: Number((center + radius * Math.sin(angleRad)).toFixed(2))
  };
}

/**
 * Builds an SVG annular sector path between an inner and outer radius.
 * @param {number} center - Center coordinate (cx and cy).
 * @param {number} outerRadius - Outer arc radius.
 * @param {number} innerRadius - Inner arc radius.
 * @param {number} startDeg - Start angle in degrees.
 * @param {number} endDeg - End angle in degrees.
 * @returns {string} SVG path data string.
 */
function buildRingSectorPath(center, outerRadius, innerRadius, startDeg, endDeg) {
  const outerStart = polarToCartesian(center, outerRadius, startDeg);
  const outerEnd = polarToCartesian(center, outerRadius, endDeg);
  const innerEnd = polarToCartesian(center, innerRadius, endDeg);
  const innerStart = polarToCartesian(center, innerRadius, startDeg);
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 0 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 0 0 ${innerStart.x} ${innerStart.y}`,
    "Z"
  ].join(" ");
}

/**
 * Generates a flat geometric SVG Cricket dartboard emblem highlighting sectors 15-20 and Bull.
 * @returns {string} Inline SVG markup for the start screen emblem.
 */
function renderDartboardEmblem() {
  const geo = DARTBOARD_GEOMETRY;
  /** @type {string[]} */
  const wireLines = [];

  for (let sectorIdx = 0; sectorIdx < geo.TOTAL_SECTORS; sectorIdx += 1) {
    const angle = geo.TOP_ANGLE_OFFSET_DEG + sectorIdx * geo.DEGREES_PER_SECTOR - geo.HALF_SECTOR_DEG;
    const outerPt = polarToCartesian(geo.CENTER, geo.DOUBLE_OUTER, angle);
    const innerPt = polarToCartesian(geo.CENTER, geo.OUTER_BULL, angle);
    wireLines.push(`<line x1="${innerPt.x}" y1="${innerPt.y}" x2="${outerPt.x}" y2="${outerPt.y}" />`);
  }

  const highlightedSectors = CRICKET_DARTBOARD_SECTORS.map(sector => {
    const centerAngle = geo.TOP_ANGLE_OFFSET_DEG + sector.index * geo.DEGREES_PER_SECTOR;
    const startAngle = centerAngle - geo.HALF_SECTOR_DEG;
    const endAngle = centerAngle + geo.HALF_SECTOR_DEG;
    const doublePath = buildRingSectorPath(geo.CENTER, geo.DOUBLE_OUTER, geo.DOUBLE_INNER, startAngle, endAngle);
    const triplePath = buildRingSectorPath(geo.CENTER, geo.TRIPLE_OUTER, geo.TRIPLE_INNER, startAngle, endAngle);
    const bedPath = buildRingSectorPath(geo.CENTER, geo.DOUBLE_INNER, geo.OUTER_BULL, startAngle, endAngle);

    return `
      <path d="${bedPath}" fill="${sector.color}" fill-opacity="0.12" />
      <path d="${doublePath}" fill="${sector.color}" />
      <path d="${triplePath}" fill="${sector.color}" />
    `;
  }).join("");

  return `
    <svg width="64" height="64" viewBox="0 0 ${geo.VIEWBOX_SIZE} ${geo.VIEWBOX_SIZE}" fill="none" aria-hidden="true">
      <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.BOARD_RADIUS}" fill="#12110f" stroke="rgba(239,233,222,0.12)" stroke-width="1.5" />
      <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.DOUBLE_OUTER}" fill="#161513" />
      ${highlightedSectors}
      <g stroke="rgba(239,233,222,0.12)" stroke-width="1">
        ${wireLines.join("")}
        <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.DOUBLE_OUTER}" fill="none" />
        <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.DOUBLE_INNER}" fill="none" />
        <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.TRIPLE_OUTER}" fill="none" />
        <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.TRIPLE_INNER}" fill="none" />
      </g>
      <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.OUTER_BULL}" fill="#34a86e" stroke="#12110f" stroke-width="1.5" />
      <circle cx="${geo.CENTER}" cy="${geo.CENTER}" r="${geo.INNER_BULL}" fill="#dc5648" />
    </svg>
  `;
}

/**
 * Generates the authentic Cricket chalk mark SVG for a given hit count (0 to 3).
 * 0 -> subtle alignment dot, 1 -> slash (/), 2 -> cross (X), 3 -> circled cross (closed).
 * @param {number} hitCount - Number of registered hits (0 to 3).
 * @returns {string} HTML/SVG markup for the target cell mark.
 */
function renderCricketMark(hitCount) {
  if (hitCount <= 0) {
    return `<span class="cricket-mark-empty" aria-hidden="true"></span>`;
  }
  if (hitCount === 1) {
    return `
      <svg class="cricket-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <line x1="6" y1="18" x2="18" y2="6" />
      </svg>
    `;
  }
  if (hitCount === 2) {
    return `
      <svg class="cricket-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <line x1="6" y1="18" x2="18" y2="6" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    `;
  }
  return `
    <svg class="cricket-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <line x1="7.5" y1="16.5" x2="16.5" y2="7.5" />
      <line x1="7.5" y1="7.5" x2="16.5" y2="16.5" />
    </svg>
  `;
}

/**
 * Renders the start/setup screen with progressive dynamic player inputs.
 * @returns {void}
 */
function renderStart() {
  state.gameActive = false;

  app.innerHTML = `
    <div class="start-layout">
      <section class="panel start-panel">
        <header class="start-header">
          <div class="start-brand">
            <div class="dartboard-emblem">${renderDartboardEmblem()}</div>
            <div>
              <h1 class="page-title">Cricket Cut-throat</h1>
              <p class="page-subtitle">Compteur de score pour fléchettes</p>
            </div>
          </div>
        </header>

        <div class="setup-section">
          <div class="section-header-row">
            <span class="section-label">Joueurs</span>
            <span class="meta-label">3 lettres max</span>
          </div>
          <div id="playerInputsList" class="player-inputs-list"></div>
        </div>

        <div class="setup-actions">
          <button id="startBtn" type="button" class="btn btn-primary btn-block">Démarrer la partie</button>
        </div>

        <footer class="setup-footer">
          <div class="marks-inline-hint">
            <span>Cibles 15–20 et Bull</span>
            <span class="marks-inline-glyphs" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="18" x2="18" y2="6"/></svg>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="18" x2="18" y2="6"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              <svg class="is-accent" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><line x1="7.5" y1="16.5" x2="16.5" y2="7.5"/><line x1="7.5" y1="7.5" x2="16.5" y2="16.5"/></svg>
            </span>
          </div>
          <button id="rulesBtn" type="button" class="btn btn-ghost">
            ${ICONS.bookOpen}
            <span>Règles</span>
          </button>
        </footer>
      </section>
    </div>
  `;

  const playerInputsList = document.getElementById("playerInputsList");
  const startBtn = document.getElementById("startBtn");
  const rulesBtn = document.getElementById("rulesBtn");
  if (rulesBtn) {
    rulesBtn.addEventListener("click", openRulesModal);
  }

  /**
   * Refreshes row indices, placeholders, and remove button visibility for all player rows.
   * @returns {void}
   */
  function refreshInputPlaceholders() {
    const rows = Array.from(playerInputsList.querySelectorAll(".player-input-row"));
    rows.forEach((row, index) => {
      const input = row.querySelector("input");
      const indexLabel = row.querySelector(".input-index");
      const removeBtn = row.querySelector(".player-remove-btn");
      const isTrailingOptional = rows.length > MIN_REQUIRED_PLAYERS && index === rows.length - 1 && input && input.value.trim().length === 0;

      if (indexLabel) {
        indexLabel.textContent = String(index + 1);
      }
      if (input) {
        input.placeholder = isTrailingOptional ? "Ajouter un joueur" : `Joueur ${index + 1}`;
        input.dataset.index = String(index);
      }
      if (removeBtn) {
        removeBtn.style.display = rows.length > MIN_REQUIRED_PLAYERS ? "inline-flex" : "none";
      }
    });
  }

  /**
   * Creates a new DOM row element for entering player initials.
   * @param {string} [initialValue=""] - Initial text value.
   * @returns {HTMLDivElement} Configured player input row element.
   */
  function createInputRow(initialValue = "") {
    const row = document.createElement("div");
    row.className = "player-input-row";

    const indexLabel = document.createElement("span");
    indexLabel.className = "input-index";
    indexLabel.setAttribute("aria-hidden", "true");

    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = MAX_INITIALS_LENGTH;
    input.value = initialValue;
    input.autocomplete = "off";
    input.spellcheck = false;
    input.className = "input-shell";

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "player-remove-btn";
    removeBtn.title = "Supprimer ce joueur";
    removeBtn.setAttribute("aria-label", "Supprimer le joueur");
    removeBtn.innerHTML = ICONS.close;

    removeBtn.addEventListener("click", () => {
      const currentRows = playerInputsList.querySelectorAll(".player-input-row");
      if (currentRows.length > MIN_REQUIRED_PLAYERS) {
        row.remove();
        refreshInputPlaceholders();
        ensureTrailingEmptyInput();
      }
    });

    row.appendChild(indexLabel);
    row.appendChild(input);
    row.appendChild(removeBtn);
    return row;
  }

  /**
   * Ensures a single trailing empty input is available when the last input has content,
   * and trims excess trailing empty inputs when cleared.
   * @returns {void}
   */
  function ensureTrailingEmptyInput() {
    const inputs = Array.from(playerInputsList.querySelectorAll("input"));
    if (inputs.length === 0) return;

    const lastInput = inputs[inputs.length - 1];
    if (lastInput.value.trim().length > 0) {
      const newRow = createInputRow();
      playerInputsList.appendChild(newRow);
      refreshInputPlaceholders();
    } else if (inputs.length > MIN_REQUIRED_PLAYERS) {
      const secondLastInput = inputs[inputs.length - 2];
      if (secondLastInput && secondLastInput.value.trim().length === 0 && lastInput.value.trim().length === 0) {
        lastInput.closest(".player-input-row")?.remove();
        refreshInputPlaceholders();
      }
    }
  }

  for (let rowIndex = 0; rowIndex < INITIAL_PLAYER_INPUT_COUNT; rowIndex += 1) {
    playerInputsList.appendChild(createInputRow());
  }
  refreshInputPlaceholders();

  playerInputsList.addEventListener("input", (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      target.value = target.value.toUpperCase();
      ensureTrailingEmptyInput();
    }
  });

  playerInputsList.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      const target = event.target;
      if (target instanceof HTMLInputElement) {
        const inputs = Array.from(playerInputsList.querySelectorAll("input"));
        const currentIndex = inputs.indexOf(target);
        if (currentIndex >= 0 && currentIndex < inputs.length - 1) {
          inputs[currentIndex + 1].focus();
        } else {
          startBtn.click();
        }
      }
    }
  });

  startBtn.addEventListener("click", () => {
    const inputs = Array.from(playerInputsList.querySelectorAll("input"));
    const enteredInitials = inputs
      .map(input => input.value.trim().toUpperCase().slice(0, MAX_INITIALS_LENGTH))
      .filter(val => val.length > 0);

    let finalInitials = enteredInitials;
    if (finalInitials.length < MIN_REQUIRED_PLAYERS) {
      finalInitials = inputs
        .map((input, idx) => {
          const val = input.value.trim().toUpperCase().slice(0, MAX_INITIALS_LENGTH);
          return val || `J${idx + 1}`;
        })
        .slice(0, Math.max(MIN_REQUIRED_PLAYERS, inputs.length > MIN_REQUIRED_PLAYERS ? inputs.length - 1 : inputs.length));

      while (finalInitials.length < MIN_REQUIRED_PLAYERS) {
        finalInitials.push(`J${finalInitials.length + 1}`);
      }
    }

    startGame(finalInitials);
  });
}

/**
 * Renders the main scoreboard screen with frozen target column and horizontal scrolling.
 * @param {{animateLayout?: boolean, animateHistory?: boolean}} [options={}] - Optional one-shot entrance animation flags.
 * @returns {void}
 */
function renderGame(options = {}) {
  const { animateLayout = false, animateHistory = false } = options;
  const previousScrollContainer = app.querySelector(".board-scroll-container");
  const previousScrollLeft = previousScrollContainer ? previousScrollContainer.scrollLeft : 0;

  const visibleHistory = state.showAllHistory
    ? state.actionLog
    : state.actionLog.slice(0, MAX_CONDENSED_HISTORY_COUNT);

  const playerCount = state.players.length;
  const gridStyle = `grid-template-columns: ${GRID_TARGET_COLUMN_WIDTH} repeat(${playerCount}, minmax(${GRID_PLAYER_COLUMN_MIN_WIDTH}, 1fr));`;

  const hasScoreDifference = state.players.some(player => player.score > 0);
  const lowestScore = Math.min(...state.players.map(player => player.score));

  const headers = state.players.map(player => {
    const isLeader = hasScoreDifference && player.score === lowestScore;
    return `
      <div class="score-card ${isLeader ? "is-leader" : ""}">
        <div class="player-header-top">
          ${isLeader ? `<span class="leader-dot" aria-hidden="true"></span>` : ""}
          <span class="player-initials" title="${player.initials}">${player.initials}</span>
        </div>
        <div class="score-value" data-score="${player.id}">${player.score}</div>
        <div class="shanghai-stack">
          <button type="button" class="shanghai-btn" data-shanghai="${SHANGHAI_POINTS_STANDARD}" data-player="${player.id}" aria-label="${player.initials} Shanghai +${SHANGHAI_POINTS_STANDARD}">
            <span>SHA</span>
            <span>+${SHANGHAI_POINTS_STANDARD}</span>
          </button>
          <button type="button" class="shanghai-btn shanghai-alt" data-shanghai="${SHANGHAI_POINTS_ALT}" data-player="${player.id}" aria-label="${player.initials} Shanghai décalé +${SHANGHAI_POINTS_ALT}">
            <span>DÉC</span>
            <span>+${SHANGHAI_POINTS_ALT}</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  const rows = TARGET_NUMBERS.map(targetNum => {
    const dead = isNumberDead(targetNum);
    const playerCells = state.players.map(player => {
      const hitCount = player.hits[targetNum];
      const closed = hitCount >= HITS_TO_CLOSE;
      const shouldFlash = state.flashCells.some(flash => flash.playerId === player.id && flash.num === targetNum);
      const cellClass = [
        "hit-cell",
        closed ? "closed" : "",
        dead ? "dead" : "",
        shouldFlash ? "penalty-flash" : ""
      ].filter(Boolean).join(" ");

      return `
        <button type="button" class="${cellClass}" data-player="${player.id}" data-number="${targetNum}" ${dead ? "disabled" : ""} aria-label="${player.initials} ${TARGET_LABELS[targetNum]} (${hitCount}/${HITS_TO_CLOSE})">
          ${renderCricketMark(hitCount)}
        </button>
      `;
    }).join("");

    const pillClass = `number-pill ${dead ? "dead" : ""}`;

    return `
      <div class="sticky-col">
        <div class="${pillClass}">${TARGET_LABELS[targetNum]}</div>
      </div>
      ${playerCells}
    `;
  }).join("");

  const zeroRowPlayerCells = state.players.map(player => {
    const shouldFlash = state.flashCells.some(flash => flash.playerId === player.id && flash.num === TARGET_NUMBER_ZERO);
    const cellClass = [
      "hit-cell",
      "zero-cell",
      player.zeros > 0 ? "has-zeros" : "",
      shouldFlash ? "penalty-flash" : ""
    ].filter(Boolean).join(" ");

    return `
      <button type="button" class="${cellClass}" data-player="${player.id}" data-zero="true" aria-label="${player.initials} Tour à zéro (${player.zeros})">
        ${ICONS.clownFace}
        ${player.zeros > 0 ? `<span class="zero-badge">${player.zeros}</span>` : ""}
      </button>
    `;
  }).join("");

  const zeroRow = `
    <div class="sticky-col">
      <div class="number-pill zero-pill">0</div>
    </div>
    ${zeroRowPlayerCells}
  `;

  const canUndo = state.history.length > 0;

  app.innerHTML = `
    <div class="game-layout ${animateLayout ? "is-entering" : ""}">
      <header class="top-bar">
        <div class="top-bar-group">
          <button id="newGameBtn" type="button" class="btn btn-ghost">
            ${ICONS.arrowLeft}
            <span>Nouvelle partie</span>
          </button>
          <button id="gameRulesBtn" type="button" class="icon-btn" title="Règles du jeu" aria-label="Règles du jeu">
            ${ICONS.bookOpen}
          </button>
        </div>
        <div class="top-bar-group">
          <button id="historyBtn" type="button" class="btn btn-ghost ${state.showHistory ? "is-active" : ""}" aria-expanded="${state.showHistory}">
            ${ICONS.history}
            <span class="btn-label-optional">Historique</span>
          </button>
          <button id="undoBtn" type="button" class="btn btn-secondary" ${canUndo ? "" : "disabled"}>
            ${ICONS.undo}
            <span>Annuler</span>
          </button>
        </div>
      </header>

      <section class="panel history-panel ${state.showHistory ? "" : "hidden"} ${animateHistory ? "is-entering" : ""}" id="historyPanel" aria-label="Historique des coups">
        <div class="history-header">
          <span class="meta-label">Derniers coups</span>
          ${state.actionLog.length > MAX_CONDENSED_HISTORY_COUNT
            ? `<button id="historyToggleBtn" type="button" class="history-toggle">${state.showAllHistory ? "Réduire" : "Tout afficher"}</button>`
            : ""}
        </div>
        <div class="history-list">
          ${state.actionLog.length === 0
            ? `<div class="history-empty">Aucun coup enregistré</div>`
            : visibleHistory.map(entry => `
              <div class="history-row">
                <span class="history-time">${entry.time}</span>
                <span class="history-text">${entry.message}</span>
              </div>
            `).join("")}
        </div>
      </section>

      <section class="panel board-panel" aria-label="Tableau de score">
        <div class="board-scroll-container">
          <div class="board-grid" style="${gridStyle}">
            <div class="sticky-col header-corner">
              <span class="corner-label">Cible</span>
            </div>
            ${headers}
            ${rows}
            ${zeroRow}
          </div>
        </div>
      </section>
    </div>
  `;

  // Restore horizontal scroll position
  const currentScrollContainer = app.querySelector(".board-scroll-container");
  if (currentScrollContainer && previousScrollLeft > 0) {
    currentScrollContainer.scrollLeft = previousScrollLeft;
  }

  document.getElementById("newGameBtn").addEventListener("click", () => {
    releaseWakeLock();
    closeWinModal();
    renderStart();
  });

  const gameRulesBtn = document.getElementById("gameRulesBtn");
  if (gameRulesBtn) {
    gameRulesBtn.addEventListener("click", openRulesModal);
  }

  document.getElementById("undoBtn").addEventListener("click", undoLast);

  document.getElementById("historyBtn").addEventListener("click", () => {
    state.showHistory = !state.showHistory;
    renderGame({ animateHistory: state.showHistory });
  });

  const historyToggle = document.getElementById("historyToggleBtn");
  if (historyToggle) {
    historyToggle.addEventListener("click", () => {
      state.showAllHistory = !state.showAllHistory;
      renderGame();
    });
  }

  app.querySelectorAll("button[data-player]").forEach(button => {
    if (button.dataset.number) {
      button.addEventListener("click", () => {
        const playerId = Number(button.dataset.player);
        const targetNumber = Number(button.dataset.number);
        handleHit(playerId, targetNumber);
      });
    } else if (button.dataset.zero) {
      button.addEventListener("click", () => {
        const playerId = Number(button.dataset.player);
        handleZero(playerId);
      });
    }
  });

  app.querySelectorAll("button[data-shanghai]").forEach(button => {
    button.addEventListener("click", () => {
      const playerId = Number(button.dataset.player);
      const points = Number(button.dataset.shanghai);
      const label = points === SHANGHAI_POINTS_STANDARD ? "Shanghai" : "Shanghai décalé";
      applyShanghai(playerId, points, label);
    });
  });

  if (state.flashScores.length > 0) {
    state.flashScores.forEach(playerId => {
      const target = app.querySelector(`.score-value[data-score="${playerId}"]`);
      if (target) target.classList.add("score-flash");
    });
    setTimeout(() => {
      app.querySelectorAll(".score-flash").forEach(node => node.classList.remove("score-flash"));
    }, FLASH_ANIMATION_DURATION_MS);
    state.flashScores = [];
  }

  if (state.flashCells.length > 0) {
    setTimeout(() => {
      app.querySelectorAll(".penalty-flash").forEach(node => node.classList.remove("penalty-flash"));
    }, FLASH_ANIMATION_DURATION_MS);
    state.flashCells = [];
  }
}

/**
 * Registers the PWA Service Worker for offline support.
 * @returns {void}
 */
function registerServiceWorker() {
  if (typeof window !== "undefined" && typeof navigator !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}

// Register service worker and boot start screen
registerServiceWorker();
renderStart();
