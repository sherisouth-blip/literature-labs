// What Kariyasu Studio needs to know about this lesson. Without a Studio link
// nothing here changes the page. How it works: kariyasu.com/studio-lesson.js
(function () {
  // Each box is copied with its own label as the question.
  const boxes = (...ids) => (S) => ids.map((id) => {
    const row = S.field('#' + id, document.querySelector('label[for="' + id + '"]').textContent.trim());
    if (id === 'dplan') row.optional = true;
    return row;
  });

  window.KARIYASU_STUDIO_LESSON = {
    id: 'writing-diagnostic',
    title: 'English Writing Diagnostic',
    pages: 'main > section',
    hide: ['main > footer', '#keep-note'],
    parts: [
      { id: 'a', section: 'A · Short response', title: 'Short response', items: boxes('a') },
      { id: 'b', section: 'B · Reading and thinking', title: 'Reading and thinking', items: boxes('b1', 'b2', 'b3', 'b4') },
      { id: 'c', section: 'C · Academic writing', title: 'Academic writing', items: boxes('c') },
      { id: 'd', section: 'D · Persuasive writing', title: 'Persuasive writing', items: boxes('dplan', 'd') },
      { id: 'e', section: 'E · Editing and sentence control', title: 'Editing and sentence control', items: boxes('e1', 'e2', 'e3', 'e4', 'e5', 'e6') },
      { id: 'f', section: 'F · Reflection', title: 'Reflection', items: boxes('f1', 'f2') },
    ],
  };
})();
