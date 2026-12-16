'use strict';

const cases = [
  {label:'生理－物理',en:'PHYSIOLOGIC–PHYSICAL',quote:'「我的身體，變得不一樣了。」',text:'造口帶來身體結構與排泄方式的改變。這是從生理－物理模式整理觀察資料的入口。',prompt:'身體出現了哪些改變？哪些行為或主觀感受需要進一步了解？',x:'18%',y:'19%'},
  {label:'自我概念',en:'SELF-CONCEPT',quote:'「我覺得自己不再好看。」',text:'她對身體形象與自我價值的感受，也受到這個改變牽動。個人層次在這裡著重自我概念。',prompt:'她如何看待現在的自己？這個改變對她有什麼意義？',x:'48%',y:'20%'},
  {label:'角色功能',en:'ROLE FUNCTION',quote:'「我不敢回去上班。」',text:'工作角色、責任與角色期待可能受到影響。生理改變同時連到她在生活中的位置。',prompt:'她擔心工作中的哪些部分？原有的角色與期待如何改變？',x:'47%',y:'51%'},
  {label:'相互依賴',en:'INTERDEPENDENCE',quote:'「我開始躲著先生。」',text:'親密關係、支持的接受與給予，也可能隨之改變。這個模式幫助我們看見她與重要他人的連結。',prompt:'她如何與重要他人互動？需要什麼支持，又如何表達需要？',x:'17%',y:'49%'}
];

const $ = (selector) => document.querySelector(selector);
let currentStep = 0;
let currentCase = 0;
let currentMode = 0;
let scriptFont = 18;
let secondsLeft = 180;
let timerId = null;
let toastId = null;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function selectStep(index, updateHash = true) {
  currentStep = Math.max(0, Math.min(steps.length - 1, index));
  const data = steps[currentStep];
  const body = $('#guide-body');
  body.replaceChildren();
  body.append(element('span', `evidence-tag${data.interpretation ? ' interpretation' : ''}`, data.tag), element('h3', '', data.title));
  const section = theorySections[currentStep];
  if (currentStep === 3) {
    body.append(element('p', '', section.blocks[0].text));
    const choices = element('div', 'mode-switches');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', '逐一選擇四種適應模式');
    section.blocks.slice(1, 5).forEach((block, index) => {
      const button = element('button', 'mode-choice', block.heading.split('（')[0]);
      button.dataset.mode = String(index);
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => selectAdaptiveMode(index));
      choices.append(button);
    });
    const detail = element('article', 'mode-detail');
    detail.id = 'mode-detail';
    detail.setAttribute('aria-live', 'polite');
    body.append(choices, detail);
    const extra = element('details', 'mode-extra');
    extra.append(element('summary', '', section.blocks[5].heading), element('p', '', section.blocks[5].text), element('aside', 'theory-note', section.note));
    body.append(extra);
  } else {
    section.blocks.forEach(block => {
      if (block.heading) body.append(element('h4', 'guide-subtitle', block.heading));
      body.append(element('p', '', block.text));
    });
    if (section.note) body.append(element('aside', 'theory-note', section.note));
  }
  $('#step-count').textContent = `${String(currentStep + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
  document.querySelectorAll('.step-tab').forEach((button, i) => button.setAttribute('aria-pressed', String(i === currentStep)));
  document.querySelectorAll('.hotspot').forEach(button => {
    const active = Number(button.dataset.step) === currentStep;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('#prev-step').disabled = currentStep === 0;
  $('#next-step').disabled = currentStep === steps.length - 1;
  if (currentStep === 3) selectAdaptiveMode(currentMode);
  body.scrollTop = 0;
  if (updateHash) history.replaceState(null, '', `#guide-${currentStep + 1}`);
}

function selectAdaptiveMode(index) {
  currentMode = index;
  const block = theorySections[3].blocks[index + 1];
  $('#mode-detail').replaceChildren(element('h4', '', block.heading), element('p', '', block.text));
  document.querySelectorAll('.mode-choice').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  document.querySelectorAll('.mode-marker').forEach(button => {
    const active = Number(button.dataset.mode) === index;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

steps.forEach((data, index) => {
  const button = element('button', 'step-tab', data.label);
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => selectStep(index));
  $('#step-tabs').append(button);
});
document.querySelectorAll('.hotspot').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.mode !== undefined) currentMode = Number(button.dataset.mode);
  selectStep(Number(button.dataset.step));
}));
$('#prev-step').addEventListener('click', () => selectStep(currentStep - 1));
$('#next-step').addEventListener('click', () => selectStep(currentStep + 1));
document.addEventListener('keydown', event => {
  if ($('#script-dialog').open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const target = event.target;
  if (target.matches('input, textarea, select, [contenteditable]')) return;
  if (target !== document.body && !target.closest('.guide-card, .diagram')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    selectStep(currentStep + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
$('#toggle-markers').addEventListener('click', () => {
  const visible = $('#hotspots').hidden;
  $('#hotspots').hidden = !visible;
  $('#toggle-markers').setAttribute('aria-pressed', String(visible));
  $('#toggle-markers').textContent = visible ? '隱藏標記' : '顯示標記';
});

function toast(message) {
  clearTimeout(toastId);
  $('#toast').textContent = message;
  $('#toast').classList.add('visible');
  toastId = setTimeout(() => $('#toast').classList.remove('visible'), 4000);
}

$('#fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if ($('#figure-card').requestFullscreen) await $('#figure-card').requestFullscreen();
    else toast('此瀏覽器不支援全螢幕，可使用「檢視原圖」放大閱讀。');
  } catch {
    toast('目前無法進入全螢幕，可使用「檢視原圖」放大閱讀。');
  }
});
document.addEventListener('fullscreenchange', () => {
  $('#fullscreen').textContent = document.fullscreenElement ? '退出全螢幕 ⛶' : '全螢幕 ⛶';
});

function selectCase(index) {
  currentCase = index;
  const data = cases[index];
  document.querySelectorAll('.case-tab').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  const article = $('#case-detail');
  const prompt = element('div', 'case-prompt');
  prompt.append(element('strong', '', '評估時可以問'), document.createTextNode(data.prompt));
  const show = element('button', 'text-button', '在圖上看這個模式 ↑');
  show.style.cssText = 'font-size:12px;margin-top:16px;color:var(--teal);text-decoration:underline;text-underline-offset:4px';
  show.addEventListener('click', () => {
    currentMode = index;
    selectStep(3);
    $('#explore').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  });
  article.replaceChildren(element('p', 'eyebrow', data.en), element('h3', '', data.quote), element('p', '', data.text), prompt, show);
}
cases.forEach((data, index) => {
  const button = element('button', 'case-tab', data.label);
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => selectCase(index));
  $('#case-tabs').append(button);
});

quizData.forEach((data, index) => {
  const article = element('article', 'quiz-card');
  const feedback = element('p', 'quiz-feedback');
  feedback.setAttribute('role', 'status');
  const options = element('div', 'quiz-options');
  data.options.forEach((text, answer) => {
    const button = element('button', 'quiz-option', text);
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      options.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      feedback.textContent = data.feedback[answer];
      feedback.dataset.correct = String(answer === data.correct);
    });
    options.append(button);
  });
  article.append(element('p', 'eyebrow', `QUESTION 0${index + 1}`), element('h3', '', data.title), options, feedback);
  $('#quizzes').append(article);
});

theorySections.forEach((section, index) => {
  $('#script-text').append(element('h3', 'script-section-title', `${index + 1}. ${section.title}（${section.english}）`));
  section.blocks.forEach(block => {
    const paragraph = element('p', '');
    if (block.heading) paragraph.append(element('strong', '', block.heading), document.createElement('br'));
    paragraph.append(document.createTextNode(block.text));
    $('#script-text').append(paragraph);
  });
  if (section.note) {
    $('#script-text').append(element('p', 'theory-note', section.note));
  }
});
document.querySelectorAll('[data-open-script]').forEach(button => button.addEventListener('click', () => $('#script-dialog').showModal()));
$('#close-script').addEventListener('click', () => $('#script-dialog').close());
$('#script-dialog').addEventListener('click', event => {
  const rect = $('#script-dialog').getBoundingClientRect();
  if (event.target === $('#script-dialog') && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) $('#script-dialog').close();
});

function renderTimer() {
  $('#timer').textContent = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
}
function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
  $('#timer-toggle').textContent = secondsLeft === 180 ? '開始計時' : '繼續計時';
  $('#timer-toggle').setAttribute('aria-pressed', 'false');
}
$('#timer-toggle').addEventListener('click', () => {
  if (timerId) return pauseTimer();
  if (secondsLeft === 0) { secondsLeft = 180; renderTimer(); }
  const endTime = Date.now() + secondsLeft * 1000;
  $('#timer-toggle').textContent = '暫停';
  $('#timer-toggle').setAttribute('aria-pressed', 'true');
  timerId = setInterval(() => {
    secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    renderTimer();
    if (secondsLeft === 0) { pauseTimer(); $('#timer-toggle').textContent = '重新計時'; $('#copy-status').textContent = '三分鐘已到，您可以繼續閱讀或重新計時。'; }
  }, 250);
});
$('#timer-reset').addEventListener('click', () => { secondsLeft = 180; pauseTimer(); renderTimer(); });
$('#script-dialog').addEventListener('close', pauseTimer);
$('#font-down').addEventListener('click', () => { scriptFont = Math.max(16, scriptFont - 1); $('#script-text').style.fontSize = `${scriptFont}px`; });
$('#font-up').addEventListener('click', () => { scriptFont = Math.min(26, scriptFont + 1); $('#script-text').style.fontSize = `${scriptFont}px`; });
$('#copy-script').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(lectureParagraphs.join('\n\n'));
    $('#copy-status').textContent = '已複製五大主題完整文字，可直接貼入備忘稿。';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents($('#script-text'));
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-status').textContent = '已選取完整文字。請按 Ctrl+C（Mac：⌘C），或使用下方下載連結。';
  }
});

function loadHash() {
  const match = /^#guide-([1-5])$/.exec(location.hash);
  selectStep(match ? Number(match[1]) - 1 : currentStep, false);
  if (match) $('#explore').scrollIntoView({behavior:'auto'});
}
window.addEventListener('hashchange', loadHash);
selectCase(0);
loadHash();
renderTimer();
