const engines = { godot: 'Godot', unity: 'Unity', unreal: 'Unreal Engine', gamemaker: 'GameMaker' };

// Each option: [label, points per engine]
const questions = [
  ['What kind of game are you making?', [
    ['2D platformer or arcade', { godot: 3, gamemaker: 3, unity: 1 }],
    ['Stylised 3D', { unity: 3, godot: 2, unreal: 1 }],
    ['Realistic 3D', { unreal: 4, unity: 1 }]]],
  ['How much coding experience do you have?', [
    ['I am a beginner', { gamemaker: 3, godot: 2 }],
    ['I know some programming', { unity: 2, godot: 2 }],
    ['I am comfortable with C++', { unreal: 3 }]]],
  ['Where will people play it?', [
    ['Mobile or web', { godot: 2, unity: 2, gamemaker: 1 }],
    ['PC', { godot: 1, unity: 1, unreal: 1, gamemaker: 1 }],
    ['Consoles or VR', { unity: 2, unreal: 2 }]]],
  ['What matters most to you?', [
    ['Free and open source', { godot: 4 }],
    ['Tutorials and ready-made assets', { unity: 3, unreal: 1 }],
    ['Top visual quality', { unreal: 3 }],
    ['Finishing a 2D game quickly', { gamemaker: 3, godot: 1 }]]]
];

const box = document.querySelector('#questions');
const bars = document.querySelector('#bars');
const result = document.querySelector('#result');

// Build the quiz and score bars with DOM methods
box.innerHTML = questions.map(([text, options], q) =>
  `<fieldset><legend>${text}</legend>${options.map(([label], o) =>
    `<label><input type="radio" name="q${q}" value="${o}"> ${label}</label>`).join('')}</fieldset>`).join('');
bars.innerHTML = Object.entries(engines).map(([id, name]) =>
  `<label>${name}: <span id="score-${id}">0</span><progress id="bar-${id}" max="14" value="0"></progress></label>`).join('');

function update() {
  const scores = { godot: 0, unity: 0, unreal: 0, gamemaker: 0 };
  const picked = box.querySelectorAll('input:checked');
  picked.forEach(input => {
    const points = questions[input.name.slice(1)][1][input.value][1];
    for (const id in points) scores[id] += points[id];
  });
  const best = Math.max(...Object.values(scores));
  const winners = Object.keys(engines).filter(id => scores[id] === best);
  const done = picked.length === questions.length;

  for (const id in engines) {
    document.querySelector(`#score-${id}`).textContent = scores[id];
    document.querySelector(`#bar-${id}`).value = scores[id];
    document.querySelector(`#${id}`).classList.toggle('winner', done && winners.includes(id));
  }
  result.textContent = done
    ? `Your pick: ${winners.map(id => engines[id]).join(' or ')}`
    : `${picked.length} of ${questions.length} questions answered.`;
}

box.addEventListener('change', update);
document.querySelector('#reset').addEventListener('click', () => {
  box.querySelectorAll('input').forEach(i => (i.checked = false));
  update();
});

// Mobile menu
const menu = document.querySelector('#menu');
const menuBtn = document.querySelector('#menu-btn');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
});

// Contact form validation
const form = document.querySelector('#contact-form');
const rules = {
  name: [v => v.length >= 2, 'Enter at least 2 characters.'],
  email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter an email like name@example.com.'],
  message: [v => v.length >= 10, 'Write at least 10 characters.']
};
form.addEventListener('submit', event => {
  event.preventDefault();
  let valid = true;
  for (const [id, [test, error]] of Object.entries(rules)) {
    const field = document.querySelector(`#${id}`);
    const ok = test(field.value.trim());
    field.classList.toggle('invalid', !ok);
    document.querySelector(`#${id}-error`).textContent = ok ? '' : error;
    if (!ok) valid = false;
  }
  document.querySelector('#form-status').textContent =
    valid ? 'Your details are valid. This is a demo, so nothing was sent.' : '';
  if (valid) form.reset();
});
