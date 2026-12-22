/* =========================================================================
 * 遊戲核心邏輯引擎 (Game Engine)
 * - 從 50 題題庫依四大題型比例隨機抽出 30 題，保證「零重複、四大題型皆有」：
 *     Picture   : 12 題 (從 20 題隨機抽)
 *     Spelling  :  6 題 (從 10 題隨機抽)
 *     Meaning   :  6 題 (從 10 題隨機抽)
 *     EN -> ZH  :  6 題 (從 10 題隨機抽)
 * - 每題選項隨機排列，避免背答案位置。
 * - 管理 30 戶房子狀態、答對/答錯計數、分類統計與錯題複習紀錄。
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

(function (ns) {
  const TOTAL_HOUSES = 30;
  const TYPE_QUOTAS = {
    picture: 12,
    spelling: 6,
    meaning: 6,
    en_to_zh: 6
  };

  const TYPE_META = {
    picture:  { label: 'Picture Quiz・圖片猜單字', shortLabel: '圖片猜單字', icon: '🖼️', color: '#4c9ce8' },
    spelling: { label: 'Spelling Quiz・英文拼字',  shortLabel: '英文拼字',   icon: '✏️', color: '#f2b729' },
    meaning:  { label: 'Word Meaning・單字意思',   shortLabel: '單字意思',   icon: '💡', color: '#44be9a' },
    en_to_zh: { label: 'English → Chinese・英翻中', shortLabel: '英翻中',    icon: '🔤', color: '#8f7fef' }
  };

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function buildGameDeck() {
    const bank = ns.QUESTION_BANK || [];
    const byType = {
      picture: [],
      spelling: [],
      meaning: [],
      en_to_zh: []
    };

    bank.forEach(function (q) {
      if (byType[q.type]) {
        byType[q.type].push(q);
      }
    });

    const chosen = [];
    Object.keys(TYPE_QUOTAS).forEach(function (type) {
      const pool = shuffle(byType[type]);
      const count = Math.min(TYPE_QUOTAS[type], pool.length);
      for (let i = 0; i < count; i++) {
        const q = pool[i];
        chosen.push({
          id: q.id,
          type: q.type,
          imageKey: q.imageKey || null,
          word: q.word || null,
          zh: q.zh || null,
          prompt: q.prompt,
          promptZh: q.promptZh || '',
          options: shuffle(q.options),
          answer: q.answer
        });
      }
    });

    return shuffle(chosen).slice(0, TOTAL_HOUSES);
  }

  function createSession() {
    const deck = buildGameDeck();
    const houses = deck.map(function (question, idx) {
      return {
        index: idx,
        number: idx + 1,
        question: question,
        status: 'pending', // 'pending' | 'delivered' | 'missed'
        chosenOption: null,
        isCorrect: null
      };
    });

    return {
      houses: houses,
      total: houses.length,
      correctCount: 0,
      wrongCount: 0,
      completedCount: 0,
      currentHouseIndex: null,
      wrongVariantToggle: 0,
      startedAt: Date.now()
    };
  }

  function answerHouse(session, houseIndex, chosenOption) {
    const house = session.houses[houseIndex];
    if (!house || house.status !== 'pending') return null;

    const isCorrect = chosenOption === house.question.answer;
    house.chosenOption = chosenOption;
    house.isCorrect = isCorrect;
    house.status = isCorrect ? 'delivered' : 'missed';

    session.completedCount += 1;
    if (isCorrect) {
      session.correctCount += 1;
    } else {
      session.wrongCount += 1;
    }

    let wrongVariant = 1;
    if (!isCorrect) {
      session.wrongVariantToggle = (session.wrongVariantToggle + 1) % 2;
      wrongVariant = session.wrongVariantToggle + 1;
    }

    return {
      house: house,
      isCorrect: isCorrect,
      correctAnswer: house.question.answer,
      wrongVariant: wrongVariant,
      isFinished: session.completedCount >= session.total
    };
  }

  function getNextPendingHouseIndex(session, afterIndex) {
    const len = session.houses.length;
    const start = typeof afterIndex === 'number' ? afterIndex + 1 : 0;
    for (let step = 0; step < len; step++) {
      const idx = (start + step) % len;
      if (session.houses[idx].status === 'pending') {
        return idx;
      }
    }
    return -1;
  }

  function getSummary(session) {
    const accuracy = session.total > 0
      ? Math.round((session.correctCount / session.total) * 100)
      : 0;

    let stars = 1;
    if (accuracy >= 85) stars = 3;
    else if (accuracy >= 60) stars = 2;

    const typeStats = {};
    Object.keys(TYPE_META).forEach(function (t) {
      typeStats[t] = { total: 0, correct: 0 };
    });

    const missedList = [];
    session.houses.forEach(function (h) {
      const t = h.question.type;
      if (typeStats[t]) {
        typeStats[t].total += 1;
        if (h.isCorrect) typeStats[t].correct += 1;
      }
      if (h.status === 'missed') {
        missedList.push(h);
      }
    });

    return {
      total: session.total,
      completed: session.completedCount,
      correct: session.correctCount,
      wrong: session.wrongCount,
      accuracy: accuracy,
      stars: stars,
      typeStats: typeStats,
      missedList: missedList
    };
  }

  ns.Engine = {
    TOTAL_HOUSES: TOTAL_HOUSES,
    TYPE_META: TYPE_META,
    createSession: createSession,
    answerHouse: answerHouse,
    getNextPendingHouseIndex: getNextPendingHouseIndex,
    getSummary: getSummary
  };
})(window.SantaGame);
