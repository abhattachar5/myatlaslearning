// core/globals.js — the single place every shared global is declared.
// Loaded FIRST on every page (before manifest/loader and all content).
//
// Why this exists: in the old layout these globals were declared scattered
// across data.js / lessons.js / science-diagrams.js, so load order was fragile.
// Declaring them here once means every content file can simply populate them
// (CURRICULUM.push(...), Object.assign(LESSONS, ...), DIAGRAMS["key"]=...) with
// no dependency on which other file loaded first.

// ── Shared content containers ───────────────────────────────────────────────
var CURRICULUM = (typeof CURRICULUM !== 'undefined' && CURRICULUM) || [];   // island/topic definitions
var FLASHCARDS = (typeof FLASHCARDS !== 'undefined' && FLASHCARDS) || [];   // flashcards
var QUESTIONS  = (typeof QUESTIONS  !== 'undefined' && QUESTIONS)  || {};   // static question banks, keyed by island id
var LESSONS    = (typeof LESSONS    !== 'undefined' && LESSONS)    || {};   // lesson HTML, keyed by island id
var DIAGRAMS   = (typeof DIAGRAMS   !== 'undefined' && DIAGRAMS)   || {};   // SVG diagrams, keyed by data-diagram name
// NOTE: TEST_GENERATORS is declared by engine/test-generator.js (which also owns
// the generation engine). It loads before any generators content file.

// ── Atlas namespace: forward-looking registration API + lifecycle ───────────
// New content can use Atlas.register({...}) instead of poking globals directly.
// Migrated (legacy) files keep using the globals above — both routes work.
var Atlas = (function () {
  var TOPICS = {};   // TOPICS[year][subject] = [ topic tiles ]
  var ready = false;

  // ── GCSE tier (Foundation / Higher) ───────────────────────────────────────
  // Maths only for now. Content that is examined on the HIGHER tier ONLY is
  // listed here in ONE place (rather than tagging every island object), so the
  // mapping is easy to audit and adjust. An island is Higher-only if its id is
  // in HIGHER_ONLY_ISLANDS or its topicId is in HIGHER_ONLY_TOPICS.
  // NB: profile.tier is the BILLING tier (free/paid) — the exam tier is a
  // separate field, profile.examTier ('foundation' | 'higher'), default 'higher'
  // so nothing is ever hidden until a student/parent opts into Foundation.
  var HIGHER_ONLY_TOPICS = {
    'm9t-01': 1,                                   // Surds (Year 9)
    'm11t-01': 1,                                  // Quadratic formula & completing the square
    'm11t-03': 1,                                  // Simultaneous (linear & quadratic)
    'm11t-04': 1,                                  // Algebraic fractions & manipulation
    'm11t-05': 1,                                  // Functions
    'm11t-06': 1,                                  // Sequences: quadratic nth term & geometric
    'm11t-07': 1,                                  // Circle theorems
    'm11t-08': 1,                                  // Sine & cosine rules
    'm11t-09': 1,                                  // Vectors
    'm11t-10': 1,                                  // Trig graphs & transformations
    'm11t-12': 1,                                  // Histograms & cumulative frequency
    'm11t-13': 1,                                  // Conditional probability & set notation
    'm11t-14': 1                                   // Gradients, areas under graphs & proof
  };
  var HIGHER_ONLY_ISLANDS = {
    // Year 10 — Higher-only islands inside otherwise mixed-tier topics
    'm10i-03-4': 1, 'm10i-03-5': 1,                // expanding 3 brackets; factorising ax²+bx+c
    'm10i-08-3': 1, 'm10i-08-4': 1,                // exact trig values; 3D trigonometry
    'm10i-07-3': 1,                                // 3D Pythagoras
    'm10i-10-3': 1,                                // area & volume scale factors
    'm10i-11-2': 1,                                // inverse proportion
    'm10i-13-2': 1,                                // stratified sampling
    'm10i-14-3': 1,                                // combined & conditional probability
    // Year 11 — Higher-only islands inside mixed-tier topics
    'm11i-02-2': 1, 'm11i-02-4': 1                 // cubic/reciprocal graphs; exponential graphs
  };

  function isHigherOnly(island) {
    if (!island) return false;
    var id = (typeof island === 'string') ? island : island.id;
    var tid = (typeof island === 'object') ? island.topicId : null;
    if (id && HIGHER_ONLY_ISLANDS[id]) return true;
    if (tid && HIGHER_ONLY_TOPICS[tid]) return true;
    // string form: also treat a topic id passed directly as Higher-only
    if (id && HIGHER_ONLY_TOPICS[id]) return true;
    return false;
  }
  function topicIsHigherOnly(topicId) { return !!HIGHER_ONLY_TOPICS[topicId]; }

  // Read the student's chosen exam tier from the active profile (default higher).
  function getExamTier() {
    try {
      var p = JSON.parse(localStorage.getItem('sm_active_profile') || 'null');
      return (p && p.examTier === 'foundation') ? 'foundation' : 'higher';
    } catch (e) { return 'higher'; }
  }
  function setExamTier(t) {
    try {
      var p = JSON.parse(localStorage.getItem('sm_active_profile') || 'null');
      if (!p) return;
      p.examTier = (t === 'foundation') ? 'foundation' : 'higher';
      localStorage.setItem('sm_active_profile', JSON.stringify(p));
    } catch (e) {}
  }
  // Parent-set percentage of greater-depth questions in a mock exam.
  function clampHardShare(n) {
    n = parseInt(n, 10);
    return isNaN(n) ? 40 : Math.min(80, Math.max(40, n));
  }
  function getHardShare() {
    try {
      var p = JSON.parse(localStorage.getItem('sm_active_profile') || 'null');
      return clampHardShare(p && p.hardShare);
    } catch (e) { return 40; }
  }
  function setHardShare(n) {
    try {
      var p = JSON.parse(localStorage.getItem('sm_active_profile') || 'null');
      if (!p) return;
      p.hardShare = clampHardShare(n);
      localStorage.setItem('sm_active_profile', JSON.stringify(p));
    } catch (e) {}
  }
  // A Foundation student cannot access Higher-only islands; everyone else can.
  function tierAllows(island) {
    return getExamTier() === 'higher' || !isHigherOnly(island);
  }

  // ── GCSE grade banding ──────────────────────────────────────────────────
  // Shared, indicative %→grade mapping. Mirrors the logic in exam.html so the
  // dashboard "GCSE standing" card and the mock-exam results use the SAME bands.
  // Boundaries are indicative (real papers vary); only Year 10/11 yield a 9–1
  // grade — earlier years return KS3 working-standard descriptors.
  function _gradeYear(year) { return year || ((typeof getUser === 'function' && getUser() || {}).year) || 'Year 7'; }
  function isGcseYear(y) { return y === 'Year 10' || y === 'Year 11'; }
  function gcseTierFor(subjectId) {
    return (['math', 'science'].indexOf(subjectId) !== -1) ? getExamTier() : 'higher';
  }
  function gradeBand(pct, year, subjectId) {
    year = _gradeYear(year);
    if (!isGcseYear(year)) {
      if (pct >= 80) return 'Strong · Greater Depth';
      if (pct >= 60) return 'Secure · Working at expected standard';
      if (pct >= 40) return 'Developing';
      return 'Emerging · needs support';
    }
    if (gcseTierFor(subjectId) === 'foundation') {
      var gf = pct >= 85 ? 5 : pct >= 70 ? 4 : pct >= 55 ? 3 : pct >= 40 ? 2 : pct >= 25 ? 1 : 0;
      return gf ? 'Grade ' + gf : 'Below Grade 1';
    }
    var g = pct >= 88 ? 9 : pct >= 78 ? 8 : pct >= 68 ? 7 : pct >= 58 ? 6 : pct >= 48 ? 5 : pct >= 38 ? 4 : pct >= 28 ? 3 : 0;
    return g ? 'Grade ' + g : 'Below Grade 3';
  }
  // Numeric grade (0 = below the reported scale); null when not a GCSE year.
  function gradeNumber(pct, year, subjectId) {
    if (!isGcseYear(_gradeYear(year))) return null;
    if (gcseTierFor(subjectId) === 'foundation') return pct >= 85 ? 5 : pct >= 70 ? 4 : pct >= 55 ? 3 : pct >= 40 ? 2 : pct >= 25 ? 1 : 0;
    return pct >= 88 ? 9 : pct >= 78 ? 8 : pct >= 68 ? 7 : pct >= 58 ? 6 : pct >= 48 ? 5 : pct >= 38 ? 4 : pct >= 28 ? 3 : 0;
  }
  // The grade numbers that make up the visible scale for a subject/tier.
  function gradeScale(subjectId) {
    if (['math', 'science'].indexOf(subjectId) !== -1) {
      return gcseTierFor(subjectId) === 'foundation' ? [1, 2, 3, 4, 5] : [4, 5, 6, 7, 8, 9];
    }
    return [1, 2, 3, 4, 5, 6, 7, 8, 9];
  }
  // Key Stage 3 (Years 7–9) working-standard scale — used before GCSE grades apply.
  function ks3Scale() { return ['Emerging', 'Developing', 'Secure', 'Greater Depth']; }
  function ks3Index(pct) { return pct >= 80 ? 3 : pct >= 60 ? 2 : pct >= 40 ? 1 : 0; }
  function gradeNote(year, subjectId) {
    year = _gradeYear(year);
    if (!isGcseYear(year)) return '';
    var tiered = (['math', 'science'].indexOf(subjectId) !== -1);
    if (!tiered) return 'Indicative GCSE grade (grades 1–9)';
    return 'Indicative GCSE grade · ' + (gcseTierFor(subjectId) === 'foundation' ? 'Foundation tier (1–5)' : 'Higher tier (4–9)');
  }
  // Resolve a topic id to its subject (math/english/science/history/geography).
  function subjectOfTopic(topicId) {
    var isl = (typeof CURRICULUM !== 'undefined') ? CURRICULUM.filter(function (i) { return i.topicId === topicId; }) : [];
    if (isl.length && isl[0].subjectId) return isl[0].subjectId;
    var c = topicId ? topicId.charAt(0) : 'm';
    return { e: 'english', s: 'science', h: 'history', g: 'geography', c: 'computing' }[c] || 'math';
  }

  function register(mod) {
    // mod: { year, subject, topics?, islands?, flashcards?, questions?, lessons?, generators? }
    if (mod.topics) {
      TOPICS[mod.year] = TOPICS[mod.year] || {};
      TOPICS[mod.year][mod.subject] = (TOPICS[mod.year][mod.subject] || []).concat(mod.topics);
    }
    if (mod.islands)   { for (var i = 0; i < mod.islands.length; i++) CURRICULUM.push(mod.islands[i]); }
    if (mod.flashcards){ for (var j = 0; j < mod.flashcards.length; j++) FLASHCARDS.push(mod.flashcards[j]); }
    if (mod.questions) { Object.assign(QUESTIONS, mod.questions); }
    if (mod.lessons)   { Object.assign(LESSONS, mod.lessons); }
    if (mod.generators && typeof TEST_GENERATORS !== 'undefined') { Object.assign(TEST_GENERATORS, mod.generators); }
  }

  return {
    register: register,
    // ── GCSE tier helpers ─────────────────────────────────────────────────
    isHigherOnly: isHigherOnly,
    topicIsHigherOnly: topicIsHigherOnly,
    getExamTier: getExamTier,
    setExamTier: setExamTier,
    tierAllows: tierAllows,
    getHardShare: getHardShare,
    setHardShare: setHardShare,

    // ── GCSE grade banding (shared with exam.html) ────────────────────────
    isGcseYear: isGcseYear,
    gcseTierFor: gcseTierFor,
    gradeBand: gradeBand,
    gradeNumber: gradeNumber,
    gradeScale: gradeScale,
    ks3Scale: ks3Scale,
    ks3Index: ks3Index,
    gradeNote: gradeNote,
    subjectOfTopic: subjectOfTopic,

    topics: function (year, subject) { return (TOPICS[year] || {})[subject] || []; },
    allTopics: function () { return TOPICS; },
    isReady: function () { return ready; },
    _markReady: function () { ready = true; },
    // onReady runs the callback now if content already loaded, else on the event
    onReady: function (cb) {
      if (ready) { cb(); }
      else { document.addEventListener('atlas:ready', function () { cb(); }, { once: true }); }
    },

    // ── Year-aware content resolution (driven by CONFIG.byYear) ───────────────
    // Every "which year's content?" decision routes through these, so adding a
    // year = add one CONFIG.byYear block; no page/planner edits needed.
    yearTopics: function (subject, year) {
      var y = (typeof CONFIG !== 'undefined' && CONFIG.byYear) ? CONFIG.byYear[year] : null;
      var f = y && y.topics && y.topics[subject];
      var arr = (typeof f === 'function') ? f() : null;
      return Array.isArray(arr) ? arr : [];
    },
    yearPassages: function (year) {
      var y = (typeof CONFIG !== 'undefined' && CONFIG.byYear) ? CONFIG.byYear[year] : null;
      var arr = (y && typeof y.passages === 'function') ? y.passages() : null;
      return Array.isArray(arr) ? arr : [];
    },
    isPassageComplete: function (passageId) {
      try { return localStorage.getItem('sm_comp_' + passageId) !== null; }
      catch (e) { return false; }
    },
    // Passages actually visible to a student: an MCQ original whose written
    // (AI-marked) companion exists is hidden once that companion takes over,
    // unless the student already completed the MCQ version — mirrors the
    // visibility rule in comprehension.html so progress counts agree.
    visiblePassages: function (year) {
      var all = this.yearPassages(year);
      var self = this;
      var writtenIds = {};
      all.forEach(function (p) { if (p.questions && p.questions.length && p.questions[0].marks !== undefined && !p.questions[0].opts) writtenIds[p.id] = true; });
      return all.filter(function (p) {
        var isWritten = !!(p.questions && p.questions.length && p.questions[0].marks !== undefined && !p.questions[0].opts);
        if (isWritten) return true;
        var hasCompanion = writtenIds[p.id + 'W'];
        return !(hasCompanion && !self.isPassageComplete(p.id));
      });
    },
    passageCompletionStats: function (year) {
      var visible = this.visiblePassages(year);
      var self = this;
      var completed = visible.filter(function (p) { return self.isPassageComplete(p.id); }).length;
      return { completed: completed, total: visible.length };
    },
    // Flat list of every topic across all configured years × subjects.
    everyTopic: function () {
      var by = (typeof CONFIG !== 'undefined' && CONFIG.byYear) ? CONFIG.byYear : {};
      var subs = (typeof CONFIG !== 'undefined' && CONFIG.subjects) ? CONFIG.subjects : ['math', 'english', 'science', 'history', 'geography', 'computing'];
      var self = this, out = [];
      Object.keys(by).forEach(function (yr) {
        subs.forEach(function (s) { out = out.concat(self.yearTopics(s, yr)); });
      });
      return out;
    },
    findTopic: function (topicId) {
      return this.everyTopic().find(function (t) { return t.id === topicId; }) || null;
    },
    isComprehensionTopic: function (topicId) {
      var by = (typeof CONFIG !== 'undefined' && CONFIG.byYear) ? CONFIG.byYear : {};
      return Object.keys(by).some(function (yr) { return by[yr].comprehensionTopicId === topicId; });
    },
    writingConfig: function (topicId) {
      var by = (typeof CONFIG !== 'undefined' && CONFIG.byYear) ? CONFIG.byYear : {};
      var yr = Object.keys(by).filter(function (y) { return by[y].writingTopicId === topicId; })[0];
      if (!yr) return null;
      var b = by[yr];
      return {
        year: yr,
        prompts: (typeof b.writingPrompts === 'function' ? b.writingPrompts() : []),
        wordRange: (Array.isArray(b.writingWordRange) ? b.writingWordRange : [200, 400])
      };
    },
    isWritingTopic: function (topicId) { return !!this.writingConfig(topicId); }
  };
})();
