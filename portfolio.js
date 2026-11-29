
const site = document.querySelector('#site');
const intro = document.querySelector('#intro');
const question = document.querySelector('#ask');

const reducedMotion = matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


// ========================================
// TERMINAL INTRODUCTION
// ========================================

function showIntroduction() {

  if (location.hash || reducedMotion) return;

  try {
    if (sessionStorage.getItem('portfolio-entered')) return;
  } catch {
    // Continue if session storage is unavailable.
  }

  const output = document.querySelector('#terminal-output');
  const enter = document.querySelector('#go');
  const terminalEnter = document.querySelector('#terminal-enter');


  // Introduction content

  const text = [
    "Hey, I'm Divyansh Malyan.",
    '',
    'Final-year Computer Science student at DIT University.',
    'Developer with a curiosity for AI and machine learning.',
    '',
    'I like figuring out how things work,',
    'experimenting with ideas, and building things',
    'that make a difference in the real world.',
    '',
    "There's always something new to learn.",
    '',
    'Welcome to my little corner of the internet.',
    '',
    'guest@portfolio ~ % open portfolio',
    '',
    ''
  ].join('\n');


  // Final terminal instruction

  const enterText = '[ Press Enter to continue... ]';


  // Typing animation settings

  const typingSpeed = 18;
  const lineDelay = 180;
  const instructionDelay = 500;
  const instructionTypingSpeed = 45;


  // Initialize the terminal

  site.inert = true;
  intro.hidden = false;

  output.textContent = '';
  enter.textContent = '';

  terminalEnter.hidden = true;
  enter.disabled = true;

  intro.focus({ preventScroll: true });


  // Animation state

  let length = 0;
  let enterLength = 0;
  let isComplete = false;
  let isOpened = false;

  let timer = setTimeout(typeCharacter, 320);


  // ========================================
  // TYPE MAIN INTRODUCTION
  // ========================================

  function typeCharacter() {

    length += 1;

    output.textContent = text.slice(0, length);

    if (length < text.length) {

      timer = setTimeout(
        typeCharacter,
        text[length - 1] === '\n'
          ? lineDelay
          : typingSpeed
      );

    } else {

      // Start typing the Enter instruction only
      // after the entire introduction is complete.

      timer = setTimeout(
        typeEnterInstruction,
        instructionDelay
      );

    }

  }


  // ========================================
  // TYPE ENTER INSTRUCTION
  // ========================================

  function typeEnterInstruction() {

    terminalEnter.hidden = false;

    enterLength += 1;

    enter.textContent = enterText.slice(0, enterLength);

    if (enterLength < enterText.length) {

      timer = setTimeout(
        typeEnterInstruction,
        instructionTypingSpeed
      );

    } else {

      // Enable interaction only after the
      // complete Enter instruction has appeared.

      isComplete = true;
      enter.disabled = false;

    }

  }


  // ========================================
  // OPEN MAIN PORTFOLIO
  // ========================================

  function openPortfolio() {

    if (isOpened) return;

    isOpened = true;

    clearTimeout(timer);

    document.removeEventListener('keydown', onKey);
    enter.removeEventListener('click', openPortfolio);

    intro.hidden = true;
    site.inert = false;

    try {

      sessionStorage.setItem('portfolio-entered', '1');

    } catch {
      // Continue if session storage is unavailable.
    }

    document.querySelector('#top').focus({
      preventScroll: true
    });

  }


  // ========================================
  // TERMINAL KEYBOARD CONTROLS
  // ========================================

  function onKey(event) {

    // Open portfolio after typing has completed.

    if (event.key === 'Enter') {

      event.preventDefault();

      if (isComplete && !event.repeat) {

        openPortfolio();

      }

    }


    // Escape allows visitors to skip the intro.

    if (event.key === 'Escape') {

      event.preventDefault();

      openPortfolio();

    }

  }


  // Mobile and mouse support

  enter.addEventListener('click', openPortfolio, {
    once: true
  });


  // Desktop keyboard support

  document.addEventListener('keydown', onKey);

}


// ========================================
// PORTFOLIO ASSISTANT KNOWLEDGE BASE
// ========================================

const answers = [

  // Personal introduction

  [
    /who is divyansh|what does he do|about divyansh|about me|introduce|who are you/i,

    'Divyansh is a final-year Computer Science student at DIT University. He enjoys building software that solves real-world problems, has hands-on experience in full-stack development, and is particularly drawn to artificial intelligence and machine learning.',

    'education'
  ],


  // Contact information

  [
    /contact|email|hire|reach|phone|social|github|linkedin/i,

    'You can reach Divyansh at divyanshmalyan03@gmail.com. His phone number, GitHub, and LinkedIn are available in the contact section.',

    'contact'
  ],


  // Hustler Job Platform

  [
    /hustler|recruitment|job platform|applicant/i,

    'Hustler lets employers post openings and track applicants while candidates upload résumés. It uses React, Express, PostgreSQL, and Supabase.',

    'projects'
  ],


  // Media Processing Platform

  [
    /ffmpeg|media processing|compression|thumbnail/i,

    'The Media Processing Platform uses FastAPI and FFmpeg to compress video, extract MP3 audio, and generate thumbnails. It supports five video formats.',

    'projects'
  ],


  // Tech At Play experience

  [
    /cricket|broadcast|streaming|sports|tech at play/i,

    'At Tech At Play, Divyansh built sports streaming screens and eight custom cricket visualizations. His charts and player flashcards were used in 250+ match broadcasts.',

    'experience'
  ],


  // Artificial intelligence and machine learning

  [
    /\b(ai|ml)\b|artificial intelligence|machine learning|deep learning/i,

    'Divyansh is particularly drawn to artificial intelligence and machine learning. He has studied their fundamentals and is exploring how these technologies can be applied to real-world problems.',

    'education'
  ],


  // Personal interests and aspirations

  [
    /interests?|passion|goals?|aspirations?|future|curiosity/i,

    'Divyansh enjoys understanding how things work, experimenting with technology, and turning ideas into practical solutions. His main areas of interest are software development, artificial intelligence, and machine learning.',

    'projects'
  ],


  // Education

  [
    /education|degree|study|studying|college|university|cgpa|graduation|graduate/i,

    'Divyansh is pursuing a B.Tech in Computer Science and Engineering at DIT University, Dehradun (2023–2027), with a CGPA of 7.07/10.',

    'education'
  ],


  // Professional experience

  [
    /experience|intern|career|ieee|youthopia|employer|worked|work history/i,

    'Divyansh interned at Tech At Play from September to November 2026. He also contributed to web development for the IEEE Student Branch and Youthopia.',

    'experience'
  ],


  // Technical skills

  [
    /stack|technolog|skills?|languages?|tools?|react|python|javascript|databases?|full.stack/i,

    'Divyansh works with React, Node.js, Express, FastAPI, PostgreSQL, and MongoDB. His programming languages include JavaScript, Python, Java, and C++.',

    'skills'
  ],


  // Projects

  [
    /project|built|portfolio/i,

    'His projects include Hustler, a full-stack recruitment platform, and a media processing application for video compression, audio extraction, and thumbnail generation. Both have live demos.',

    'projects'
  ]

];


// ========================================
// CHAT MESSAGE RENDERING
// ========================================

function addMessage(role, text) {

  const thread = document.querySelector('#thread');

  const message = document.createElement('div');

  message.className = 'm ' + role;


  // Assistant avatar

  if (role === 'a') {

    const avatar = document.createElement('span');

    avatar.className = 'av';

    avatar.setAttribute(
      'aria-label',
      'Portfolio assistant'
    );

    avatar.textContent = 'D';

    message.append(avatar);

  }


  // Message bubble

  const bubble = document.createElement('div');

  bubble.className = 'bub';

  bubble.textContent = text;

  message.append(bubble);

  thread.hidden = false;

  thread.append(message);

  return bubble;

}


// ========================================
// ASSISTANT RESPONSE LOGIC
// ========================================

function respond(value) {

  const text = value.trim();

  if (!text) return;

  question.value = '';


  // Display the user's question

  addMessage('u', text);


  // Search the knowledge base

  const answer = answers.find(
    ([match]) => match.test(text)
  );


  if (answer) {

    const [, response, section] = answer;

    const bubble = addMessage('a', response);


    // Add a link to the relevant portfolio section

    const link = document.createElement('a');

    link.className = 'project-link';

    link.href = '#' + section;

    link.textContent = 'View ' + section;

    bubble.append(' ', link);

  } else {

    // Fallback response

    addMessage(
      'a',

      'You can ask me about Divyansh’s background, technical skills, projects, professional experience, or his interests in AI and machine learning.'

    );

  }


  // Scroll to the latest message

  const thread = document.querySelector('#thread');

  thread.scrollTop = thread.scrollHeight;

}


// ========================================
// PORTFOLIO ASSISTANT EVENT LISTENERS
// ========================================

document.querySelector('#spot').hidden = false;


// Handle submitted questions

document.querySelector('#question-form')
  .addEventListener('submit', event => {

    event.preventDefault();

    respond(question.value);

  });


// Handle suggested questions

document.querySelector('#chips')
  .addEventListener('click', event => {

    const chip = event.target.closest('[data-q]');

    if (chip) {

      respond(chip.dataset.q);

    }

  });


// Press "/" to focus the assistant

document.addEventListener('keydown', event => {

  if (
    event.key === '/' &&
    intro.hidden &&
    event.target !== question &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey
  ) {

    event.preventDefault();

    question.focus();

  }

});


// ========================================
// GLASS HOVER EFFECT
// ========================================

document.addEventListener('pointermove', event => {

  const glass = event.target.closest('.glass');

  if (!glass || reducedMotion) return;

  const bounds = glass.getBoundingClientRect();

  glass.style.setProperty(
    '--x',
    ((event.clientX - bounds.left) / bounds.width * 100) + '%'
  );

});


// ========================================
// INITIALIZE PORTFOLIO
// ========================================

showIntroduction();
