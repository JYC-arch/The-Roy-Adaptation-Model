'use strict';

const lectureParagraphs = [
  '剛才那張流程圖，是把適應系統拉成一條線來看。現在這張是 Roy 和 Andrews 在 1999 年的版本，講的是同一個系統，但是畫成了圓形。為什麼要換成圓的？因為人不是生產線，沒有辦法一站一站分開來看。',
  '我們先找箭頭。左上角是刺激，它從外面進來，直接到達中間的粗黑圈，也就是因應歷程。個人的部分，是調節和認知次系統在這裡運作；如果看的是家庭或機構，就是穩定和革新次系統。這個圈放在最裡面，意思很清楚：它在人的內部，我們看不到。',
  '再看右下角，兩個箭頭往外走，這是行為，也就是我們在床邊看得到、聽得到的反應。請注意，護理師的評估和箭頭的方向剛好相反。我們先看到行為，再往回找是什麼刺激造成的，這就是後面要談的兩層次評估。',
  '接著看四個綠色的圓，它們是四個適應模式。這四個圓互相重疊，而且都伸進中間的因應歷程。以一位剛做造口的病人來說，身體的改變在生理-物理模式；她覺得自己不再好看，是自我概念；她不敢回去上班，是角色功能；她開始躲著先生，是相互依賴。刺激只有一個，四個模式卻一起動了。所以評估表雖然分成四格，我們心裡要記得，這四格是同一個人。',
  '圖上的線也可以留意一下。綠色的圓在外側是實線，到了重疊和靠近中心的地方，多半變成虛線。我們可以這樣理解：外側是觀察得到的表現，裡面是只能推論的歷程。',
  '兩個行為箭頭的長度也不同，一個大約停在外圈的邊緣，一個穿了出去。教學上常把它們解讀成適應性反應和無效反應。不過圖上並沒有標示，這是解讀，各位寫報告引用時要說清楚。',
  '最外面這一圈寫著人類系統，英文用的是複數，所以它可以是一個人，也可以是一個家庭、一個社區。環上的適應，則是整個系統努力的方向。',
  '最後把兩張圖放在一起比較。圓形圖把整體性畫出來了，可是沒有畫回饋，也沒有標出三種刺激。流程圖有回饋，步驟清楚，卻容易讓人以為人像機器一樣，東西從這邊進、從那邊出。沒有一張圖能把理論說完，每一種畫法都會突顯一些東西，也會藏起一些東西。請先記住這個差別，等一下談理論的限制時，我們會回來問：一個開放、互動的系統，用輸入和輸出來描述，到底合不合適？'
];

const steps = [
  { label: '整體', tag: '圖面觀察', title: '同一個系統，換一種看法。', paragraphs: ['流程圖把適應系統展開成過程；這張圓形圖則把人放回互相牽動的關係中。', '先別急著背名詞。觀察：刺激從哪裡進來？行為往哪裡出去？四個模式如何重疊？'], callout: '人不是生產線，無法一站一站分開來看。' },
  { label: '刺激／因應', tag: '圖面觀察＋模型概念補充', title: '先找刺激，再看因應。', paragraphs: ['左上方 STIMULI 箭頭指向中央粗黑圈，圈內標示 COPING PROCESSES（因應歷程）。', '個人層次：調節與認知次系統。群體層次：穩定與革新次系統。這些是概念補充，名稱並未逐一寫在本圖上。'], callout: '內在因應歷程無法直接看見，需要從行為與其他評估資料推論。' },
  { label: '行為', tag: '圖面觀察＋評估概念補充', title: '從看得見的行為，往回追。', paragraphs: ['右下兩個 BEHAVIOR 箭頭朝外，提醒我們留意床邊可看見、聽見的反應。', '評估時，先觀察與評估行為，再辨認影響行為的刺激。這是講稿引入「兩層次評估」的方向。'], callout: '圖的箭頭向外走；護理評估從行為往內追。' },
  { label: '四個模式', tag: '圖面觀察＋案例說明', title: '四格評估，同一個人。', paragraphs: ['四個互相重疊的模式：生理－物理、自我概念－群體認同、角色功能、相互依賴。', '造口手術後，身體、自我形象、工作角色與親密關係可能同時改變。往下點選案例，從四個角度理解同一個情境。'], callout: '模式幫助我們整理資料；重疊的圓提醒我們保持整體觀。' },
  { label: '虛實線', tag: '教學解讀', interpretation: true, title: '看見線，也辨認解讀。', paragraphs: ['外側多為實線，靠近中心與重疊處可見虛線。這是圖面可直接觀察的特徵。', '講稿以「外側的可觀察表現、內部的推論歷程」幫助理解。這屬教學解讀，本圖沒有以圖例直接定義虛實線的意義。'], callout: '引用時，請將線條特徵與對線條的解釋分開。' },
  { label: '雙箭頭', tag: '教學解讀', interpretation: true, title: '箭頭有長短，圖上沒有分類。', paragraphs: ['兩支向外的箭頭都只標示 BEHAVIOR，長度與延伸位置有所不同。', '講稿提到可解讀為適應性反應與無效反應，但本圖沒有直接標明哪一支對應哪一類，不能只憑箭頭長短作分類。'], callout: '能確認的是「兩支都是行為」；分類說法需另有明確依據。' },
  { label: '人類系統', tag: '圖面觀察＋模型概念補充', title: '從一個人，看到一個群體。', paragraphs: ['外環上方寫著 HUMAN SYSTEMS，下方是 ADAPTATION（適應）。', 'Roy 模型可用於個人與群體，例如家庭、機構或社區。適用層次來自模型概念，不能僅由英文複數本身推導。'], callout: '外環把四個模式與因應歷程放在同一個人類系統裡。' },
  { label: '兩圖比較', tag: '圖面比較＋課堂討論', title: '每一張圖，都有它的視角。', paragraphs: ['圓形圖突顯整體與重疊關係；本圖未明示回饋，也未分別標出三種刺激。', '流程圖讓過程與回饋更清楚，但可能帶來線性的印象。往下比較兩種畫法，再思考輸入／輸出的描述方式。'], callout: '圖面未畫出的概念，不等於理論不存在。' }
];

const cases = [
  {label:'生理－物理',en:'PHYSIOLOGIC–PHYSICAL',quote:'「我的身體，變得不一樣了。」',text:'造口帶來身體結構與排泄方式的改變。這是從生理－物理模式整理觀察資料的入口。',prompt:'身體出現了哪些改變？哪些行為或主觀感受需要進一步了解？',x:'18%',y:'19%'},
  {label:'自我概念',en:'SELF-CONCEPT',quote:'「我覺得自己不再好看。」',text:'她對身體形象與自我價值的感受，也受到這個改變牽動。個人層次在這裡著重自我概念。',prompt:'她如何看待現在的自己？這個改變對她有什麼意義？',x:'48%',y:'20%'},
  {label:'角色功能',en:'ROLE FUNCTION',quote:'「我不敢回去上班。」',text:'工作角色、責任與角色期待可能受到影響。生理改變同時連到她在生活中的位置。',prompt:'她擔心工作中的哪些部分？原有的角色與期待如何改變？',x:'47%',y:'51%'},
  {label:'相互依賴',en:'INTERDEPENDENCE',quote:'「我開始躲著先生。」',text:'親密關係、支持的接受與給予，也可能隨之改變。這個模式幫助我們看見她與重要他人的連結。',prompt:'她如何與重要他人互動？需要什麼支持，又如何表達需要？',x:'17%',y:'49%'}
];

const quizData = [
  {title:'護理師的評估，先從哪裡開始？',options:['先觀察行為，再辨認刺激','先由箭頭長度判定反應類型'],correct:0,feedback:['對。講稿先從可觀察行為出發，再追查影響行為的刺激。','再看一次行為箭頭：先看到反應，再往回追查刺激；箭頭長度不能直接決定反應類型。']},
  {title:'能只憑本圖，指定哪支箭頭是無效反應嗎？',options:['不能，本圖並未直接標示','可以，較長的就是無效反應'],correct:0,feedback:['對。兩支箭頭都標示 BEHAVIOR；適應性或無效反應的分類，需要其他明確依據。','這是解讀，不能當作本圖明確標示的事實。原圖兩支箭頭的文字都只有 BEHAVIOR。']}
];

const $ = (selector) => document.querySelector(selector);
let currentStep = 0;
let currentCase = 0;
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
  data.paragraphs.forEach(text => body.append(element('p', '', text)));
  body.append(element('div', 'guide-callout', data.callout));
  $('#step-count').textContent = `${String(currentStep + 1).padStart(2, '0')} / 08`;
  document.querySelectorAll('.step-tab').forEach((button, i) => button.setAttribute('aria-pressed', String(i === currentStep)));
  document.querySelectorAll('.hotspot').forEach(button => {
    const active = Number(button.dataset.step) === currentStep;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('#prev-step').disabled = currentStep === 0;
  $('#next-step').disabled = currentStep === steps.length - 1;
  if (currentStep !== 3) $('#mode-focus').hidden = true;
  if (updateHash) history.replaceState(null, '', `#guide-${currentStep + 1}`);
}

steps.forEach((data, index) => {
  const button = element('button', 'step-tab', data.label);
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => selectStep(index));
  $('#step-tabs').append(button);
});
document.querySelectorAll('.hotspot').forEach(button => button.addEventListener('click', () => selectStep(Number(button.dataset.step))));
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
    selectStep(3);
    const focus = $('#mode-focus');
    focus.style.left = data.x;
    focus.style.top = data.y;
    focus.hidden = false;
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

lectureParagraphs.forEach(text => $('#script-text').append(element('p', '', text)));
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
    $('#copy-status').textContent = '已複製完整講稿，可直接貼入備忘稿。';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents($('#script-text'));
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copy-status').textContent = '已選取講稿。請按 Ctrl+C（Mac：⌘C），或使用下方下載連結。';
  }
});

function loadHash() {
  const match = /^#guide-([1-8])$/.exec(location.hash);
  selectStep(match ? Number(match[1]) - 1 : currentStep, false);
}
window.addEventListener('hashchange', loadHash);
selectCase(0);
loadHash();
renderTimer();
