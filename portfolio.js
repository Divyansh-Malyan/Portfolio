const site = document.querySelector('#site');
const intro = document.querySelector('#intro');
const question = document.querySelector('#ask');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function showIntroduction() {
  if (location.hash || reducedMotion) return;
  try {
    if (sessionStorage.getItem('portfolio-entered')) return;
  } catch { /* The intro also works for local files with storage disabled. */ }

  const output = document.querySelector('#terminal-output');
  const enter = document.querySelector('#go');
  const text = [
    'Divyansh Malyan',
    'Full stack engineer · B.Tech CSE, DIT University',
    '',
    'Built streaming interfaces and live cricket graphics at Tech At Play.',
    '',
    'guest@portfolio ~ % open portfolio'
  ].join('\n');

  site.inert = true;
  intro.hidden = false;
  enter.focus({ preventScroll: true });
  let length = 0;
  let timer = setTimeout(typeCharacter, 320);
  function typeCharacter() {
    length += 1;
    output.textContent = text.slice(0, length);
    if (length < text.length) {
      timer = setTimeout(typeCharacter, text[length - 1] === '\n' ? 320 : 48);
    }
  }

  function openPortfolio() {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    intro.hidden = true;
    site.inert = false;
    try { sessionStorage.setItem('portfolio-entered', '1'); } catch { }
    document.querySelector('#top').focus({ preventScroll: true });
  }
  function onKey(event) {
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      openPortfolio();
    }
  }
  enter.addEventListener('click', openPortfolio, { once: true });
  document.addEventListener('keydown', onKey);
}

const answers = [
  [/hustler|recruitment|job platform|applicant/i, 'Hustler lets employers post openings and track applicants while candidates upload résumés. It uses React, Express, PostgreSQL, and Supabase.', 'projects'],
  [/ffmpeg|media processing|compression|thumbnail/i, 'The Media Processing Platform uses FastAPI and FFmpeg to compress video, extract MP3 audio, and generate thumbnails. It supports five video formats.', 'projects'],
  [/cricket|broadcast|streaming|sports|tech at play/i, 'At Tech At Play, Divyansh built sports streaming screens and eight custom cricket visualizations. His charts and player flashcards were used in 250+ match broadcasts.', 'experience'],
  [/education|degree|study|studying|college|university|cgpa/i, 'Divyansh is studying Computer Science and Engineering at DIT University, Dehradun (2023–2027). His résumé lists a CGPA of 7.07/10.', 'education'],
  [/contact|email|hire|reach|phone|social|github|linkedin/i, 'You can reach Divyansh at divyanshmalyan03@gmail.com. His phone, GitHub, and LinkedIn are in the contact section.', 'contact'],
  [/stack|technolog|skills?|languages?|tools?|react|python|javascript|databases?/i, 'Divyansh works with React, Node.js, Express, FastAPI, PostgreSQL, and MongoDB. His languages include JavaScript, Python, Java, and C++.', 'skills'],
  [/experience|intern|career|ieee|youthopia|employer|worked|work history/i, 'Divyansh interned at Tech At Play from September to November 2026. He also built web interfaces for the IEEE Student Branch and Youthopia.', 'experience'],
  [/project|built|portfolio/i, 'His projects include Hustler, a full-stack recruitment platform, and a media processing app for video compression and audio extraction. Both have live demos.', 'projects'],
  [/who|what does|about divyansh|introduce|full stack/i, 'Divyansh Malyan is a full stack engineer studying at DIT University. His work spans sports streaming, live cricket graphics, recruitment software, and media processing.', 'experience']
];

function addMessage(role, text) {
  const thread = document.querySelector('#thread');
  const message = document.createElement('div');
  message.className = 'm ' + role;
  if (role === 'a') {
    const avatar = document.createElement('span');
    avatar.className = 'av';
    avatar.setAttribute('aria-label', 'Portfolio assistant');
    avatar.textContent = 'D';
    message.append(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bub';
  bubble.textContent = text;
  message.append(bubble);
  thread.hidden = false;
  thread.append(message);
  return bubble;
}

function respond(value) {
  const text = value.trim();
  if (!text) return;
  question.value = '';
  addMessage('u', text);
  const answer = answers.find(([match]) => match.test(text));
  if (answer) {
    const [, response, section] = answer;
    const bubble = addMessage('a', response);
    const link = document.createElement('a');
    link.className = 'project-link';
    link.href = '#' + section;
    link.textContent = 'View ' + section;
    bubble.append(' ', link);
  } else {
    addMessage('a', 'I can answer questions from Divyansh’s résumé. Try asking about his internship, education, or projects.');
  }
  const thread = document.querySelector('#thread');
  thread.scrollTop = thread.scrollHeight;
}

document.querySelector('#spot').hidden = false;
document.querySelector('#question-form').addEventListener('submit', event => {
  event.preventDefault();
  respond(question.value);
});
document.querySelector('#chips').addEventListener('click', event => {
  const chip = event.target.closest('[data-q]');
  if (chip) respond(chip.dataset.q);
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && intro.hidden && event.target !== question && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    question.focus();
  }
});
document.addEventListener('pointermove', event => {
  const glass = event.target.closest('.glass');
  if (!glass || reducedMotion) return;
  const bounds = glass.getBoundingClientRect();
  glass.style.setProperty('--x', ((event.clientX - bounds.left) / bounds.width * 100) + '%');
});
showIntroduction();
