// What Kariyasu Studio needs to know about this lesson. Without a Studio link
// nothing here changes the page. How it works: kariyasu.com/studio-lesson.js
(function () {
  const byId = (id) => document.getElementById(id);
  const label = (id) => document.querySelector('label[for="' + id + '"]').textContent.trim();
  // Text boxes, each with the question written above it.
  const boxes = (...ids) => (S) => ids.map((id) => S.field('#' + id, label(id)));
  // Lists where the lesson holds the right choice in the page.
  const lists = (name, count, answer) => (S) => Array.from({ length: count }, (_, i) => name + (i + 1))
    .map((id) => S.field('#' + id, label(id), (v) => v === byId(id).dataset[answer]));
  const question = (id) => (S) => [S.field('#' + id, byId(id).closest('.card').querySelector('h3').textContent.trim())];
  const shown = (id) => ['details[data-studio~="' + id + '"]'];

  const reflect = (S) => [
    ...[1, 2, 3, 4, 5].map((n) => S.field('#check' + n, byId('check' + n).closest('label').textContent.trim())),
    ...[1, 2, 3].map((n) => Object.assign(S.field('#mark' + n, byId('mark' + n).getAttribute('aria-label')), { optional: true })),
    S.field('#reflection', label('reflection')),
  ];

  const part = (id, section, title, items, reveals) => ({ id, section, title, items, reveals });
  window.KARIYASU_STUDIO_LESSON = {
    id: 'beyond-appearances-unit-1',
    title: 'Beyond Appearances · Unit 1',
    pages: '.page',
    hide: ['#nav', '.shell > .tools', '.progress', '.footnav', 'footer', '#exportCard', '#nextUnit', '#openQuoteWorkshop', '#quoteBack', '#quoteExam'],
    css: '.layout{display:block!important}',
    parts: [
      part('notice', 'Look closely', '1. Notice', boxes('observe'), shown('notice')),
      part('connect', 'Look closely', '2. Connect', boxes('infer'), shown('connect')),
      part('alternatives', 'Look closely', '3. Consider alternatives', boxes('unknown'), shown('alternatives')),
      part('vocab-match', 'Words in context', 'Match the vocabulary', lists('match', 9, 'correct'), ['#showVocab']),
      part('vocab-try', 'Words in context', 'Rewrite the words', boxes('vocab1', 'vocab2'), shown('vocab-try')),
      part('first-reading', 'First reading', 'Meet Richard Cory', boxes('voice', 'portrait', 'prediction'), shown('first-reading')),
      part('associations', 'Connect the clues', 'Two words: imperially, king', (S) => [S.field('#association1', 'imperially: associations'), S.field('#association2', 'king: connections')], shown('associations')),
      part('word-change', 'Connect the clues', 'Change a word, change the impression', boxes('wordchange'), shown('word-change')),
      part('contrast', 'Connect the clues', 'Contrast and perspective', boxes('contrast'), shown('contrast')),
      part('ending', 'Read the ending', 'When the meaning changes', boxes('difference', 'rethink', 'limits'), shown('ending')),
      part('analysis', 'Build an analysis', 'Claim, evidence, reasoning', boxes('claim', 'evidence', 'reasoning'), shown('analysis')),
      part('q1', 'Exam practice', 'Question 1 (4 marks)', question('q1'), ['#modelAnswers']),
      part('q2', 'Exam practice', 'Question 2 (6 marks)', question('q2'), ['#modelAnswers']),
      part('q3', 'Exam practice', 'Question 3 (10 marks)', question('q3'), ['#modelAnswers']),
      part('reflect', 'Review & reflect', 'Self-check and reflection', reflect),
      part('quote-quiz', 'Integrating quotations', 'Choose the best integration', lists('quoteQuiz', 5, 'quoteAnswer'), ['#showQuotes']),
      part('quote-rewrite', 'Integrating quotations', 'Apply it to your analysis', boxes('quoteRewrite1', 'quoteRewrite2'), shown('quote-rewrite')),
    ],
  };
})();
