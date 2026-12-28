// What Kariyasu Studio needs to know about this lesson. Without a Studio link
// nothing here changes the page. How it works: kariyasu.com/studio-lesson.js
//
// Answers are put back by tapping the lesson's own cards, so the lesson's own
// Check works on them exactly as if the student had just done it.
(function () {
  const byId = (id) => document.getElementById(id);
  const all = (sel) => [...document.querySelectorAll(sel)];
  const words = (n) => n.textContent.trim();

  // Cards dropped beside a label (matchRoad, matchImage).
  const match = (id) => () => all('#' + id + ' .m-row').map((row, i) => {
    const zone = row.querySelector('.zone');
    const card = () => zone.querySelector('.dchip');
    return {
      id: id + i,
      q: words(row.querySelector('.m-label')),
      get: () => (card() ? words(card()) : null),
      set: (v) => { all('#' + id + ' .dchip').find((c) => words(c) === v).click(); zone.click(); },
      text: (v) => v,
      ok: () => card().dataset.key === zone.dataset.key,
    };
  });

  // Cards sorted into columns (sortNet).
  const columns = (id) => () => all('#' + id + ' .dchip').map((card, i) => {
    const column = () => card.closest('.col');
    return {
      id: id + i,
      q: words(card),
      get: () => (column() ? column().dataset.key : null),
      set: (v) => { card.click(); document.querySelector('#' + id + ' .col[data-key="' + v + '"]').click(); },
      text: () => words(column().querySelector('.col-title')),
      ok: (v) => v === card.dataset.key,
    };
  });

  // One button chosen in each row (sortForm, sortFig). choiceData and choicePicks are the lesson's.
  const choices = (id) => () => all('#' + id + ' .sort-row').map((row, i) => ({
    id: id + i,
    q: words(row.querySelector('.txt')),
    get: () => { const b = row.querySelector('.choice.picked'); return b ? words(b) : null; },
    set: (v) => [...row.querySelectorAll('.choice')].find((b) => words(b) === v).click(),
    text: (v) => v,
    ok: () => choicePicks[id][i] === choiceData[id].items[i][1],
  }));

  // Words or syllables tapped in a line.
  const taps = (id, q, right) => () => {
    const items = all('#' + id + ' .syl');
    return [{
      id,
      q,
      get: () => { const on = items.map((b, i) => (b.classList.contains('on') ? i : -1)).filter((i) => i > -1); return on.length ? on : null; },
      set: (v) => v.forEach((i) => items[i].click()),
      text: (v) => v.map((i) => words(items[i])).join(', '),
      ok: () => items.every((b, i) => b.classList.contains('on') === right(b, i)),
    }];
  };

  function storyOrder() {
    const list = byId('orderStory');
    const now = () => [...list.children].map((li) => Number(li.dataset.i));
    const start = now().join();
    return [{
      id: 'orderStory',
      q: 'My order',
      get: () => (now().join() === start ? null : now()),
      set: (v) => v.forEach((n) => list.appendChild(list.querySelector('li[data-i="' + n + '"]'))),
      text: (v) => v.map((n, i) => (i + 1) + '. ' + words(list.querySelector('li[data-i="' + n + '"] .otxt'))).join('\n') +
        '\n' + v.filter((n, i) => n === i).length + ' of ' + v.length + ' in the right place',
      ok: (v) => v.every((n, i) => n === i),
    }];
  }

  const dress = (S) => {
    const items = all('.wear');
    return [{
      id: 'wear',
      q: 'What he is wearing',
      get: () => { const on = items.filter((b) => b.classList.contains('on')).map((b) => b.dataset.part); return on.length ? on : null; },
      set: (v) => items.filter((b) => v.includes(b.dataset.part)).forEach((b) => b.click()),
      text: (v) => items.filter((b) => v.includes(b.dataset.part)).map(words).join(', '),
    }, S.field('#dressWhy', 'Why does the poet dress him up so finely?')];
  };

  const box = (id, q) => (S) => [S.field('#' + id, q)];
  const plan = (S) => [
    S.field('#planWho', 'Who is travelling?'), S.field('#planWhere', 'Where and when?'), S.field('#planStop', 'Where do they stop?'),
    S.field('#planDanger', 'What goes wrong, or what surprise is waiting?'), S.field('#planRefrain', 'My repeated line (refrain)'),
    S.field('input[name="shape"]', 'Stanza shape'),
  ];

  const part = (id, section, title, items) => ({ id, section, title, items });
  window.KARIYASU_STUDIO_LESSON = {
    id: 'highwayman',
    title: 'The Highwayman',
    pages: '.tab-content',
    hide: ['.tabs-wrap', '.step-nav', 'button[onclick="exportWork()"]', 'button[onclick="savePDF()"]', '#exportStatus'],
    parts: [
      part('last-trip', 'On the Road', 'Your last long trip', box('roadNow', 'Where I stopped, and why')),
      part('then-and-now', 'On the Road', 'Then and now', match('matchRoad')),
      part('dress', 'Highwaymen', 'Dress the highwayman', dress),
      part('hard-times', 'Highwaymen', 'Hard times: then and now', columns('sortNet')),
      part('hungry-or-greedy', 'Highwaymen', 'Hungry or greedy?', box('whyRob', 'What I think')),
      part('story-order', 'Meet the Poem', 'Put the story in order', storyOrder),
      part('tims-choice', 'Meet the Poem', 'Tim’s choice', box('timWhy', 'Why Tim tells the soldiers')),
      part('sonnet-or-ballad', 'The Ballad', 'Sonnet, ballad, or both?', choices('sortForm')),
      part('repetition', 'The Ballad', 'Repetition hunt', taps('huntRiding', 'Repeated words I tapped', (b) => b.dataset.ok === '1')),
      part('refrain', 'The Ballad', 'The refrain comes back', box('refrainWhy', 'Why Noyes repeats the words')),
      part('gallop', 'Sound & Image', 'Feel the gallop', taps('beatLine', 'Strong beats I tapped', (b, i) => beatStrong.includes(i))),
      part('picture-it', 'Sound & Image', 'Picture it', match('matchImage')),
      part('metaphor-or-simile', 'Sound & Image', 'Metaphor or simile?', choices('sortFig')),
      part('plan', 'Write Your Ballad', 'My ballad plan', plan),
      part('ballad', 'Write Your Ballad', 'My ballad', box('draftBox', 'My first stanza (or two)')),
    ],
  };
})();
