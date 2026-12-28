// What Kariyasu Studio needs to know about this lesson. Without a Studio link
// nothing here changes the page. How it works: kariyasu.com/studio-lesson.js
(function () {
  const all = (sel) => [...document.querySelectorAll(sel)];

  // A sentence with two gaps: the lesson's own check decides if each is right.
  const gaps = (sel) => all(sel + ' .box').map((box, i) => {
    const [x, y] = box.querySelectorAll('input');
    const send = (el) => el.dispatchEvent(new Event('input', { bubbles: true }));
    return {
      id: sel + i,
      q: box.dataset.q,
      get: () => (x.value.trim() || y.value.trim() ? [x.value, y.value] : null),
      set: (v) => { [x.value, y.value] = v; send(x); },
      text: (v) => v.map((t) => t.trim() || '…').join(' / '),
      ok: () => box.ok().every(Boolean),
    };
  });

  // Boxes with their question in the label.
  const boxes = (S, sel, kind, right) => all(sel + ' .box').map((box, i) =>
    S.field(sel + ' .box:nth-of-type(' + (i + 1) + ') ' + kind, box.querySelector('label').firstChild.textContent.trim(), right && ((v) => right(v, i))));

  function story() {
    const buttons = all('[data-studio="stories"] button');
    const names = ['Story A: I left home late. I missed the train.', 'Story B: I left home early. I caught the train.'];
    let pressed = null;
    buttons.forEach((b, i) => b.addEventListener('click', () => { pressed = i; }));
    return [{ id: 'story', q: 'Which story really happened?', get: () => pressed, set: (i) => buttons[i].click(), text: (i) => names[i], ok: (i) => i === 0 }];
  }

  window.KARIYASU_STUDIO_LESSON = {
    id: 'third-conditional',
    title: 'Third Conditional',
    pages: 'main > section',
    hide: ['main > nav', 'main > footer', '#keep-copy'],
    parts: [
      { id: 'observe', section: 'Observe', title: 'The last train home (speaking)', items: [] },
      { id: 'stories', section: 'Discover', title: 'One evening, two stories', items: story },
      { id: 'build-negative', section: 'Build', title: 'Try it with a negative', reveals: ['#build details'], items: () => gaps('#build') },
      { id: 'fill', section: 'Practise', title: '1. Complete both parts', reveals: ['#fill details'], items: () => gaps('#fill') },
      { id: 'match', section: 'Practise', title: '2. Match each condition to its result', items: (S) => boxes(S, '#match', 'select', (v, i) => v === String(i)) },
      { id: 'fix', section: 'Practise', title: '3. Find and fix the mistakes', reveals: ['#fix details'], items: (S) => boxes(S, '#fix', 'textarea') },
      { id: 'write', section: 'Create', title: 'What would have happened?', reveals: ['#write details'], items: (S) => boxes(S, '#write', 'textarea') },
      { id: 'own-story', section: 'Create', title: 'Now tell your own story', items: (S) => [S.field('[data-studio="own-story"] textarea', 'A small decision I made yesterday')] },
    ],
  };
})();
