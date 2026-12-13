// core/config.js — the single source of truth for which years/subjects exist.
// Flip a year from `years` into `active` to switch it on across the whole app.
var CONFIG = {
  years:    ['y7', 'y8', 'y9', 'y10', 'y11'],
  active:   ['y7', 'y8', 'y9', 'y10', 'y11'],   // all five years live (every subject); Y7 loads first so Y8 reuse resolves
  subjects: ['math', 'english', 'science', 'history', 'geography', 'computing', 'comprehension'],

  // Prerequisite gating (DEF-004/005). When true, an island stays locked until
  // its prerequisites are completed (Proficient or better) and a topic test stays
  // locked until every subtopic in the topic is done. Default OFF — free
  // navigation, the current behaviour. Flip to true to enforce ordered study.
  enforcePrerequisites: false,

  // Adaptive topic tests. When true, the test setup screen offers an "Adaptive
  // difficulty" toggle: questions are served on the fly, escalating to greater-
  // depth items after a correct streak and easing back after a wrong streak,
  // instead of a fixed pre-generated paper. Foundation-tier students are capped
  // at the medium band. Default ON (the toggle still defaults off per-test).
  adaptiveTests: true,

  // Human-friendly labels
  yearLabel:    { y7: 'Year 7', y8: 'Year 8', y9: 'Year 9', y10: 'Year 10', y11: 'Year 11' },
  subjectLabel: { math: 'Mathematics', english: 'English', science: 'Science',
                  history: 'History', geography: 'Geography', computing: 'Computing', comprehension: 'Comprehension' },

  // ── Year-aware content sources (the single place pages/planner resolve "which
  // year's content?"). Adding a year = add a block here (+ its content + manifest).
  // Getters are LAZY — they resolve the (const) topic arrays at call-time, after
  // content has loaded. Keyed by the display year (matches user.year).
  byYear: {
    'Year 7': {
      topics: {
        math:      function () { return typeof MATH_TOPICS       !== 'undefined' ? MATH_TOPICS       : []; },
        english:   function () { return typeof ENGLISH_TOPICS    !== 'undefined' ? ENGLISH_TOPICS    : []; },
        science:   function () { return typeof SCIENCE_Y7_TOPICS !== 'undefined' ? SCIENCE_Y7_TOPICS : []; },
        history:   function () { return typeof HISTORY_TOPICS    !== 'undefined' ? HISTORY_TOPICS    : []; },
        geography: function () { return typeof GEOGRAPHY_TOPICS  !== 'undefined' ? GEOGRAPHY_TOPICS  : []; },
        computing: function () { return typeof COMPUTING_TOPICS_Y7 !== 'undefined' ? COMPUTING_TOPICS_Y7 : []; }
      },
      passages:             function () { return typeof COMPREHENSION_PASSAGES !== 'undefined' ? COMPREHENSION_PASSAGES : []; },
      comprehensionTopicId: 'et-04',
      writingTopicId:       'et-06',
      writingPrompts:       function () { return typeof WRITING_PROMPTS !== 'undefined' ? WRITING_PROMPTS : []; },
      writingWordRange:     [200, 400]
    },
    'Year 8': {
      topics: {
        math:      function () { return typeof MATH_TOPICS_Y8      !== 'undefined' ? MATH_TOPICS_Y8      : []; },
        english:   function () { return typeof ENGLISH_TOPICS_Y8   !== 'undefined' ? ENGLISH_TOPICS_Y8   : []; },
        science:   function () { return typeof SCIENCE_TOPICS_Y8   !== 'undefined' ? SCIENCE_TOPICS_Y8   : []; },
        history:   function () { return typeof HISTORY_TOPICS_Y8   !== 'undefined' ? HISTORY_TOPICS_Y8   : []; },
        geography: function () { return typeof GEOGRAPHY_TOPICS_Y8 !== 'undefined' ? GEOGRAPHY_TOPICS_Y8 : []; }
      },
      passages:             function () { return typeof COMPREHENSION_PASSAGES_Y8 !== 'undefined' ? COMPREHENSION_PASSAGES_Y8 : []; },
      comprehensionTopicId: 'e8t-04',
      writingTopicId:       'e8t-06',
      writingPrompts:       function () { return typeof WRITING_PROMPTS_Y8 !== 'undefined' ? WRITING_PROMPTS_Y8 : []; },
      writingWordRange:     [300, 500]
    },
    'Year 9': {
      topics: {
        math:      function () { return typeof MATH_TOPICS_Y9      !== 'undefined' ? MATH_TOPICS_Y9      : []; },
        english:   function () { return typeof ENGLISH_TOPICS_Y9   !== 'undefined' ? ENGLISH_TOPICS_Y9   : []; },
        science:   function () { return typeof SCIENCE_TOPICS_Y9   !== 'undefined' ? SCIENCE_TOPICS_Y9   : []; },
        history:   function () { return typeof HISTORY_TOPICS_Y9   !== 'undefined' ? HISTORY_TOPICS_Y9   : []; },
        geography: function () { return typeof GEOGRAPHY_TOPICS_Y9 !== 'undefined' ? GEOGRAPHY_TOPICS_Y9 : []; }
      },
      passages:             function () { return typeof COMPREHENSION_PASSAGES_Y9 !== 'undefined' ? COMPREHENSION_PASSAGES_Y9 : []; },
      comprehensionTopicId: 'e9t-04',
      writingTopicId:       'e9t-06',
      writingPrompts:       function () { return typeof WRITING_PROMPTS_Y9 !== 'undefined' ? WRITING_PROMPTS_Y9 : []; },
      writingWordRange:     [350, 600]
    },
    'Year 10': {
      topics: {
        math:      function () { return typeof MATH_TOPICS_Y10      !== 'undefined' ? MATH_TOPICS_Y10      : []; },
        english:   function () { return typeof ENGLISH_TOPICS_Y10   !== 'undefined' ? ENGLISH_TOPICS_Y10   : []; },
        science:   function () { return typeof SCIENCE_TOPICS_Y10   !== 'undefined' ? SCIENCE_TOPICS_Y10   : []; },
        history:   function () { return typeof HISTORY_TOPICS_Y10   !== 'undefined' ? HISTORY_TOPICS_Y10   : []; },
        geography: function () { return typeof GEOGRAPHY_TOPICS_Y10 !== 'undefined' ? GEOGRAPHY_TOPICS_Y10 : []; }
      },
      passages:             function () { return typeof COMPREHENSION_PASSAGES_Y10 !== 'undefined' ? COMPREHENSION_PASSAGES_Y10 : []; },
      comprehensionTopicId: 'e10t-04',
      writingTopicId:       'e10t-06',
      writingPrompts:       function () { return typeof WRITING_PROMPTS_Y10 !== 'undefined' ? WRITING_PROMPTS_Y10 : []; },
      writingWordRange:     [400, 650]
    },
    'Year 11': {
      topics: {
        math:      function () { return typeof MATH_TOPICS_Y11      !== 'undefined' ? MATH_TOPICS_Y11      : []; },
        english:   function () { return typeof ENGLISH_TOPICS_Y11   !== 'undefined' ? ENGLISH_TOPICS_Y11   : []; },
        science:   function () { return typeof SCIENCE_TOPICS_Y11   !== 'undefined' ? SCIENCE_TOPICS_Y11   : []; },
        history:   function () { return typeof HISTORY_TOPICS_Y11   !== 'undefined' ? HISTORY_TOPICS_Y11   : []; },
        geography: function () { return typeof GEOGRAPHY_TOPICS_Y11 !== 'undefined' ? GEOGRAPHY_TOPICS_Y11 : []; }
      },
      passages:             function () { return typeof COMPREHENSION_PASSAGES_Y11 !== 'undefined' ? COMPREHENSION_PASSAGES_Y11 : []; },
      comprehensionTopicId: 'e11t-04',
      writingTopicId:       'e11t-09',
      writingPrompts:       function () { return typeof WRITING_PROMPTS_Y11 !== 'undefined' ? WRITING_PROMPTS_Y11 : []; },
      writingWordRange:     [400, 700]
    }
  }
};
