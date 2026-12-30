(() => {
'use strict';
const remoteLibrary=true;
const paths={home:'M3 9 12 2l9 7v11q0 1-1 1h-5v-8H9v8H4q-1 0-1-1z',folder:'M2 5q0-2 2-2h6l3 3h7q2 0 2 2v10q0 2-2 2H4q-2 0-2-2z M2 10h20',cards:'M4 13 2 5l13-3 1 4M8 8h13v13H8z M11 13h7m-7 4h4',check:'M4 12l5 5L20 6',sync:'M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5M20 14A8 8 0 0 1 6 18l-2-3m0 5v-5h5',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',back:'m15 5-7 7 7 7',more:'m9 5 7 7-7 7',arrow:'M3 12h17m-7-7 7 7-7 7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',save:'M6 3h12v18l-6-4-6 4z',book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',db:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 1 0 18 0V6M3 12a9 3 0 1 0 18 0',net:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4M5 16v-4h14v4',os:'M2 4h20v13H2zM12 17v4m-5 0h10M6 8l2 2-2 2m5 0h4',ok:'M21 12a9 9 0 1 1-9-9q2 0 3 .6M8 11l4 4 9-10',cloud:'M5 17a5 5 0 0 1 1-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8M9 15l3 3 5-6',wifi:'M3 3l18 18M3 8a15 15 0 0 1 3-2m4-1q6-1 11 3M6 12q2-2 4-2m5 0 3 2M9 16q3-2 6 0M12 20v.2',close:'M5 5l14 14m0-14L5 19',down:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5'}
function i(k,n=21,fill=false){return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
const mark='<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="10" fill="#6048c3"/><path d="M7 9h18v10l-9 6-9-6Z" fill="#fff"/><path d="M11 14l5 4 5-4" stroke="#6048c3" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path fill="#ffc16b" d="M18 5h5v8l-2.5-2-2.5 2z"/></svg>'
const art=`<svg class="art" viewBox="0 0 158 166" aria-hidden="true"><g fill="#ffc775"><path d="M23 13q1 10 10 11-9 1-10 11-1-10-10-11 9-1 10-11M135 112q2 12 13 13-11 2-13 13-1-12-13-13 12-1 13-13"/><circle cx="142" cy="51" r="3"/></g><path d="M5 83Q37 20 119 35T134 148" stroke="#b09bff" stroke-dasharray="3 5" stroke-width="1.6" fill="none"/><g transform="rotate(-12 76 90)"><path fill="#ff9546" d="M20 53q0-7 7-7h34l9 10h54v81H20z"/><rect x="37" y="34" width="79" height="94" rx="6" fill="#d0bcff" transform="rotate(18 76 90)"/><rect x="32" y="28" width="78" height="102" rx="6" fill="#fff6de" transform="rotate(6 76 90)"/><path d="M49 48h30m-30 9h42m-42 9h32" stroke="#b3a2eb" stroke-width="4" stroke-linecap="round"/><path d="M85 34h14v31l-7-5-7 5" fill="#ff7f5e"/><path fill="#ffbc63" d="M20 70q1 7 8 7h94q8 0 7 9l-5 46q0 9-9 9H29q-9 0-9-9z"/><path d="M25 86h99l-5 48H26z" fill="none" stroke="#b85d30" stroke-dasharray="3 4"/><g stroke="#63391d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m62 101-10 8 10 8m21-16 10 8-10 8m-7-19-7 22"/></g></g><path d="M26 126q1 13 14 14-13 1-14 14-1-13-14-14 13-1 14-14" fill="#fff4e0"/></svg>`

;
function validate(doc) {
  function check(condition) { if (!condition) throw Error('Неверная структура библиотеки') }
  function text(v){check(typeof v==='string' && v.trim().length && v.length<50000)}
  function list(v, fn){check(Array.isArray(v)&&v.length);v.forEach(fn)}
  function indexed(arr,fn) {
    const ids=new Set()
    list(arr,x=>{text(x.id);check(/^[a-z][a-z0-9-]{0,60}$/.test(x.id)&&!ids.has(x.id));ids.add(x.id);fn(x)})
  }
  function pair(p){check(Array.isArray(p)&&p.length===2);p.forEach(text)}
  indexed(doc.subjects,s=>{
    text(s.title);check(['code','db','net','os','book'].includes(s.icon))
    indexed(s.topics,t=>{
      text(t.title);text(t.label);check(['theory','defense'].includes(t.kind))
      list(t.brief,text)
      indexed(t.sections,p=>{
        text(p.title);text(p.text)
        if(p.code!=null)text(p.code)
        if(p.details!=null)p.details.forEach(pair)
      })
      list(t.questions,pair)
    })
  })
  return doc
}

;
(() => {
  'use strict';

  const style = `
    .pv {
      --pv-ink: #f3edff;
      --pv-muted: #beafd4;
      --pv-purple: #d3b9ff;
      --pv-warm: #ffc694;
      --pv-bg: #171224;
      --pv-panel: #201830;
      --pv-line: #47365f;
      box-sizing: border-box;
      min-width: 0;
      width: 100%;
      padding: clamp(12px, 3.5%, 22px);
      border: 1px solid var(--pv-line);
      border-radius: 20px;
      background: radial-gradient(ellipse at 92% 0%, #2b1d42 0%, transparent 58%), var(--pv-bg);
      color: var(--pv-ink);
      text-align: left;
      color-scheme: dark;
      overflow-wrap: anywhere;
      container-type: inline-size;
    }
    .pv *, .pv *::before, .pv *::after { box-sizing: border-box; }
    .pv .pv-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 5px 12px;
      margin-bottom: 10px;
    }
    .pv .pv-name {
      margin: 0;
      color: var(--pv-ink);
      font-size: 15px;
      font-weight: 720;
      line-height: 1.3;
    }
    .pv .pv-count {
      color: var(--pv-muted);
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }
    .pv .pv-progress {
      display: grid;
      grid-auto-columns: minmax(0, 1fr);
      grid-auto-flow: column;
      gap: 5px;
      margin-bottom: 16px;
    }
    .pv .pv-progress span {
      height: 3px;
      border-radius: 10px;
      background: #4a3a5e;
    }
    .pv .pv-progress .pv-done { background: #9c79d0; }
    .pv .pv-progress .pv-current { background: var(--pv-warm); }
    .pv .pv-title {
      display: block;
      margin: 0 0 5px;
      font-size: 17px;
      font-weight: 740;
      line-height: 1.28;
      color: var(--pv-ink);
    }
    .pv .pv-description {
      margin: 0 0 14px;
      color: var(--pv-muted);
      font-size: 13px;
      line-height: 1.52;
    }
    .pv .pv-tiles { display: grid; gap: 6px; min-width: 0; }
    .pv .pv-tile {
      position: relative;
      display: grid;
      gap: 5px;
      min-width: 0;
      padding: 9px 10px;
      border: 1px solid var(--pv-line);
      border-radius: 10px;
      background: var(--pv-panel);
    }
    .pv .pv-tile[data-tone="purple"] {
      border-color: #9b75d1;
      background: #2a1e40;
    }
    .pv .pv-tile[data-tone="warm"] {
      border-color: #ba805b;
      background: #342335;
    }
    .pv .pv-tile-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 3px 8px;
    }
    .pv .pv-label { color: var(--pv-purple); font-size: 13px; font-weight: 700; }
    .pv [data-tone="warm"] .pv-label { color: var(--pv-warm); }
    .pv .pv-meta {
      color: var(--pv-muted);
      font-size: 11px;
      font-weight: 650;
      line-height: 1.25;
    }
    .pv .pv-detail { color: var(--pv-ink); font-size: 13px; line-height: 1.4; }
    .pv .pv-empty { color: var(--pv-muted); font-size: 12px; }
    .pv code {
      padding: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: 0.94em/1.45 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .pv .pv-tile code { display: block; font-size: 11px; }
    .pv .pv-records { display: grid; gap: 2px; }
    .pv .pv-arrow {
      width: fit-content;
      color: var(--pv-warm);
      font-size: 12px;
      font-weight: 650;
      line-height: 1.3;
      overflow-wrap: anywhere;
    }
    .pv .pv-flow > .pv-arrow { margin: 0 0 0 10px; }
    .pv .pv-action {
      display: flex;
      align-items: flex-start;
      gap: 7px;
      margin: 0 0 8px;
      padding: 6px 9px;
      border-radius: 8px;
      background: #301f37;
      color: var(--pv-warm);
      font-size: 12px;
      line-height: 1.45;
    }
    .pv .pv-action span:first-child { flex: 0 0 auto; }
    .pv .pv-table-group { display: grid; gap: 8px; min-width: 0; }
    .pv .pv-table {
      border: 1px solid var(--pv-line);
      border-radius: 10px;
      background: var(--pv-panel);
      min-width: 0;
      overflow: hidden;
    }
    .pv .pv-table table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      color: var(--pv-ink);
      font-size: 12px;
      line-height: 1.4;
    }
    .pv .pv-table caption {
      text-align: left;
      padding: 7px 8px 3px;
      color: var(--pv-purple);
      font-weight: 750;
    }
    .pv .pv-table th, .pv .pv-table td {
      padding: 5px 8px;
      text-align: left;
      overflow-wrap: anywhere;
    }
    .pv .pv-table th { color: var(--pv-muted); font-size: 11px; font-weight: 650; }
    .pv .pv-table td { border-top: 1px solid #392e4e; }
    .pv .pv-table .pv-result { background: #392637; color: var(--pv-warm); }
    .pv .pv-panel {
      padding: 9px 10px;
      border: 1px solid var(--pv-line);
      border-radius: 10px;
      background: var(--pv-panel);
      color: var(--pv-ink);
      font-size: 13px;
      line-height: 1.48;
    }
    .pv .pv-bits { display: flex; flex-wrap: wrap; gap: 5px; margin: 5px 0; }
    .pv .pv-bit {
      display: inline-grid;
      place-items: center;
      min-width: 19px;
      min-height: 23px;
      border: 1px solid var(--pv-line);
      border-radius: 5px;
      color: var(--pv-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }
    .pv .pv-bit[data-net="true"] { border-color: #8d68bd; color: var(--pv-purple); background: #33234e; }
    .pv button {
      appearance: none;
      min-width: 44px;
      min-height: 44px;
      padding: 6px 10px;
      border: 1px solid #695187;
      border-radius: 10px;
      background: #241a35;
      color: var(--pv-ink);
      font: inherit;
      font-size: 13px;
      line-height: 1.25;
      cursor: pointer;
      overflow-wrap: anywhere;
    }
    .pv button:not([aria-disabled="true"]):hover { border-color: var(--pv-purple); }
    .pv button:focus-visible { outline: 2px solid #ffcc9e; outline-offset: 3px; }
    .pv button[aria-disabled="true"] {
      color: var(--pv-muted);
      border-color: var(--pv-line);
      cursor: default;
    }
    .pv .pv-controls {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
      gap: 8px;
      margin-top: 13px;
    }
    .pv .pv-next {
      border-color: #ddc4ff;
      background: #d3b9ff;
      color: #201331;
      font-weight: 750;
    }
    .pv .pv-next:hover { background: #e4d0ff; }
    .pv .pv-question {
      display: grid;
      gap: 6px;
      margin-top: 10px;
    }
    .pv .pv-choice { text-align: left; }
    .pv .pv-choice[aria-pressed="true"] { border-color: var(--pv-purple); background: #37264e; }
    .pv .pv-feedback {
      margin: 2px 0 0;
      color: var(--pv-warm);
      font-size: 12px;
      line-height: 1.45;
    }
    .pv .pv-feedback:empty { margin: 0; }
    .pv .pv-sr {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    @container (min-width: 460px) {
      .pv .pv-file-stores { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .pv .pv-table-group, .pv .pv-choice-pair { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  `;


  const diagramTags = new Set([
    'caption', 'code', 'div', 'span', 'strong', 'table', 'tbody', 'td', 'th', 'thead', 'tr'
  ]);

  function make(document, tag, className = '', label = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (label) element.textContent = label;
    return element;
  }

  function appendDiagram(parent, nodes) {
    for (const node of nodes) {
      if (typeof node === 'string') {
        parent.append(node);
        continue;
      }
      if (!node || !diagramTags.has(node.tag) || !Array.isArray(node.children)) continue;
      const attrs = node.attrs || {};
      const className = typeof attrs.class === 'string'
        ? attrs.class.split(/\s+/).filter(name => /^pv-[a-z-]+$/.test(name)).join(' ')
        : '';
      const element = make(parent.ownerDocument, node.tag, className);
      if (attrs['aria-hidden'] === 'true') element.setAttribute('aria-hidden', 'true');
      if (node.tag === 'th' && attrs.scope === 'col') element.scope = 'col';
      if (attrs['data-tone'] === 'purple' || attrs['data-tone'] === 'warm') {
        element.dataset.tone = attrs['data-tone'];
      }
      if (attrs['data-net'] === 'true') element.dataset.net = 'true';
      appendDiagram(element, node.children);
      parent.append(element);
    }
  }

  function makeChoices(document, options) {
    const group = make(document, 'div', options.length === 2 ? 'pv-question pv-choice-pair' : 'pv-question');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Варианты ответа');
    const feedback = make(document, 'p', 'pv-feedback');
    feedback.setAttribute('role', 'status');
    const choices = options.map(([label, explanation]) => {
      const button = make(document, 'button', 'pv-choice', label);
      button.type = 'button';
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
        feedback.textContent = explanation;
      });
      return button;
    });
    group.append(...choices);
    return [group, feedback];
  }

  window.mountVisual = (element, key, allVisuals) => {
    if (!allVisuals || !Object.hasOwn(allVisuals, key)) return false;
    const visual = allVisuals[key];
    if (!visual || typeof visual.name !== 'string' || !Array.isArray(visual.steps) || !visual.steps.length) {
      return false;
    }

    const document = element.ownerDocument;
    if (!document.getElementById('pocket-visual-styles')) {
      const stylesheet = make(document, 'style');
      stylesheet.id = 'pocket-visual-styles';
      stylesheet.textContent = style;
      document.head.append(stylesheet);
    }

    const card = make(document, 'section', 'pv');
    card.setAttribute('aria-label', visual.name);
    const header = make(document, 'div', 'pv-header');
    const count = make(document, 'span', 'pv-count');
    header.append(make(document, 'p', 'pv-name', visual.name), count);
    const progress = make(document, 'div', 'pv-progress');
    progress.setAttribute('aria-hidden', 'true');
    const screen = make(document, 'div', 'pv-screen');
    const controls = make(document, 'div', 'pv-controls');
    const back = make(document, 'button', 'pv-back', '← Назад');
    const next = make(document, 'button', 'pv-next');
    back.type = next.type = 'button';
    controls.append(back, next);
    const status = make(document, 'p', 'pv-sr pv-status');
    status.setAttribute('role', 'status');
    card.append(header, progress, screen, controls, status);
    element.replaceChildren(card);

    const total = visual.steps.length;
    const indicators = visual.steps.map(() => make(document, 'span'));
    progress.append(...indicators);
    let active = 0;

    function render(announce) {
      const current = visual.steps[active];
      const position = `Шаг ${active + 1} из ${total}`;
      count.textContent = position;
      for (const [index, indicator] of indicators.entries()) {
        indicator.classList.toggle('pv-current', index === active);
        indicator.classList.toggle('pv-done', index < active);
      }
      screen.replaceChildren(
        make(document, 'h3', 'pv-title', current.title),
        make(document, 'p', 'pv-description', current.description)
      );
      appendDiagram(screen, current.diagram);
      if (current.options) screen.append(...makeChoices(document, current.options));
      back.setAttribute('aria-disabled', String(active === 0));
      next.textContent = active === total - 1 ? '↺ Сначала' : 'Далее →';
      if (announce) status.textContent = `${position}. ${current.title}.`;
    }

    back.addEventListener('click', () => {
      if (active === 0) return;
      active -= 1;
      render(true);
    });

    next.addEventListener('click', () => {
      active = (active + 1) % total;
      render(true);
    });

    render(false);
    return true;
  };
})();

;
const dbName='pocket-'+new URL('./',location.href).pathname
let db,doc,stored,registration,shellReady=false,working=false,problem='',lastCheck=0
const decodeKey=value=>{
  const clean=value.replace(/\s/g,'')
  if(!/^[a-zA-Z0-9_-]{22}$/.test(clean))throw Error('Нужны все 22 знака из личной карточки.')
  return crypto.subtle.importKey('raw',Uint8Array.from(atob(clean.replaceAll('-','+').replaceAll('_','/')+'=='),x=>x.charCodeAt(0)),{name:'AES-GCM'},false,['decrypt'])
}
function openDatabase(){
  return new Promise((ok,no)=>{
    const task=indexedDB.open(dbName,1)
    task.onupgradeneeded=()=>task.result.createObjectStore('library')
    task.onsuccess=()=>{db=task.result;db.onversionchange=()=>db.close();ok()}
    task.onerror=()=>no(task.error)
  })
}
function localWrite(record,existing=false){
  return new Promise((ok,no)=>{
    const tx=db.transaction('library','readwrite'), store=tx.objectStore('library')
    let replaced=false
    const read=store.get('current')
    read.onsuccess=()=>{
      if(record===null){store.delete('current');replaced=true}
      else if((!existing||read.result)&&(!read.result||read.result.revision<=record.revision)){store.put(record,'current');replaced=true}
    }
    tx.oncomplete=()=>ok(replaced)
    tx.onabort=()=>no(tx.error)
  })
}
function localRead(){
  return new Promise((ok,no)=>{
    const r=db.transaction('library').objectStore('library').get('current')
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  })
}
async function unpack(bin,key){
  const payload=await crypto.subtle.decrypt({name:'AES-GCM',iv:bin.slice(0,12)},key,bin.slice(12))
  const loaded=JSON.parse(new TextDecoder().decode(payload))
  if(loaded.version!==1||!Number.isSafeInteger(loaded.revision))throw Error('Обнови Pocket для этой версии библиотеки.')
  return validate(loaded)
}
async function download(key,file){
  const existing=!!stored
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),15000)
  try {
    if(file&&file.size>8100000)throw Error('Слишком большой файл для этой версии Pocket.')
    if(!file&&!remoteLibrary)throw Error('Выбери файл Pocket.bin.')
    const r=file?{ok:true,arrayBuffer:()=>file.arrayBuffer()}:await fetch('./library.bin',{signal:controller.signal,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})
    if(!r.ok)throw Error('Не удалось получить библиотеку. Проверь интернет и повтори.')
    const bin=await r.arrayBuffer()
    if(bin.byteLength>8100000||bin.byteLength<29)throw Error('Некорректный файл обновления.')
    const next=await unpack(bin,key)
    if(stored&&next.revision<=stored.revision)return false
    const record={bin,key,revision:next.revision}
    if(!await localWrite(record,existing))throw Error('В другой вкладке есть более свежая версия. Переоткрой Pocket.')
    stored=record
    return next
  }finally{clearTimeout(timer)}
}
function describeError(e) {
  if(e.name==='OperationError')return stored?'Не удалось проверить новую версию. Старая доступна.':'Проверь код подключения. Используй его целиком.'
  if(e.name==='QuotaExceededError')return 'Не хватает места на устройстве.'
  if(e.name==='AbortError'||e.name==='TypeError')return 'Нет связи с библиотекой. Попробуй позже.'
  return e.name==='Error'?e.message:'Не удалось сохранить данные. Проверь доступ к хранилищу.'
}
async function refreshShell(){
  const target=navigator.serviceWorker?.controller
  shellReady=false
  if(target)shellReady=await new Promise(ok=>{
    const c=new MessageChannel(),done=v=>{clearTimeout(timer);c.port1.close();ok(v)}
    const timer=setTimeout(()=>done(false),3000)
    c.port1.onmessage=e=>done(e.data?.ready===true)
    target.postMessage('CHECK_SHELL',[c.port2])
  })
  updateBadge()
}
async function initWorker(){
  if(!navigator.serviceWorker)return
  let controlled=!!navigator.serviceWorker.controller
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(controlled){location.reload();return}
    controlled=true;refreshShell()
  })
  try{
    registration=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'})
    registration.addEventListener('updatefound',()=>{
      const worker=registration.installing
      worker?.addEventListener('statechange',()=>{if(worker.state==='installed')setTimeout(updateBadge,200)})
    })
    await navigator.serviceWorker.ready
    await refreshShell()
  }catch{updateBadge()}
}

;
const $=q=>document.querySelector(q), head=$('header'), main=$('main'), dialog=$('dialog')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const listOf=()=>doc.subjects.flatMap(s=>s.topics.map(t=>({s,t,key:s.id+'/'+t.id})))
const link=(url,inside,cls,alt='')=>`<a href="#${url}" class="${cls}" ${alt?'aria-label="'+esc(alt)+'"':''}>${inside}</a>`
const button=(act,inside,cls='primary',alt='')=>`<button type="button" class="${cls}" data-do="${act}" ${alt?'aria-label="'+esc(alt)+'"':''}>${inside}</button>`
const brand=`<span class="brand">${mark}Pocket</span>`
let prefs={last:'',modes:{},favorites:[],scroll:{},weak:{},tabs:{},expanded:{}}
let current='',currentKey='',pendingDoc,query='',toastTimer,scrollTimer,pageKey='',quiz
const getPref=()=>{try{Object.assign(prefs,JSON.parse(localStorage.getItem(dbName)||'{}'))}catch{}}
function save(){if(!doc)return;try{localStorage.setItem(dbName,JSON.stringify(prefs))}catch{notify('Не удалось сохранить позицию чтения')}}
function notify(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;toastTimer=setTimeout(()=>$('#toast').textContent='',3500)}
function emblem(icon){return `<span class="emblem tone-${icon}">${i(icon,23)}</span>`}
function goHome(){if(location.hash)location.hash='';else show()}
function updateBadge(){
  const badge=$('.status')
  if(!badge)return
  const ready=shellReady&&stored
  const upgrade=!!registration?.waiting||!!pendingDoc
  badge.className='status'+(upgrade?' new':ready?' good':'')
  badge.innerHTML=upgrade?i('down',16)+'Обновить':ready?i('ok',16)+'Скачано':i('cloud',16)+'Загрузка'
  if(!upgrade&&!ready&&doc&&!working)badge.innerHTML=i('wifi',16)+'Проверить'
}
function renderTop(parent,caption,extra=''){
 const status=button('sync','Проверить','status','Состояние библиотеки')
 head.innerHTML=(caption?link(parent,i('back',20)+'<span>'+esc(caption)+'</span>','back'):brand)+
   '<div class="bar">'+(caption?extra:status+link('find',i('search',22),'ico','Поиск'))+'</div>'
 updateBadge()
}
function unlock(msg=''){
 head.innerHTML=brand
 main.innerHTML=`<div class="unlock">${art}<h1>Твоя библиотека</h1>
   <p class="lead">${remoteLibrary?'Вставь код из личной карточки Pocket. Он останется в этом браузере.':'Выбери файл Pocket.bin из «Файлов» и вставь код из личной карточки. Обе вещи нужны только при подключении.'}</p>
   <form id="unlock">${remoteLibrary?'':'<label for="package">Файл библиотеки</label><input id="package" type="file" required>'}<label for="key">Код подключения</label><input id="key" type="password" placeholder="22 знака" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="none" required>
   <p id="error" class="notice" role="alert">${esc(msg)}</p><button class="primary" type="submit">Открыть библиотеку ${i('arrow',19)}</button></form>
   <details ${/iPhone/.test(navigator.userAgent)&&!navigator.standalone?'open':''}><summary>Как добавить на iPhone?</summary>
   <p class="small">В Safari нажми «Поделиться» → «На экран Домой». Выбери «Открыть как веб-приложение». Запусти Pocket с иконки, потом введи код и дождись «Скачано».</p></details>
 </div>`
 $('#unlock').onsubmit=async e=>{
   e.preventDefault()
   if(working)return
   const submit=$('#unlock button')
   working=true;submit.disabled=true;submit.textContent='Подключаю…';$('#error').textContent=''
   try{
     if(!db)await openDatabase()
     const key=await decodeKey($('#key').value.trim())
     doc=await download(key,$('#package')?.files?.[0])
     if(!doc)throw Error('Переоткрой приложение.')
     lastCheck=Date.now();problem=''
     navigator.storage?.persist?.().catch(()=>{})
     show()
   }catch(err){$('#error').textContent=describeError(err)}
   finally{working=false;submit.disabled=false;submit.textContent='Открыть библиотеку';updateBadge()}
 }
}
const kindName=t=>t.kind==='defense'?'Защита':'Теория'
const topicRow=({s,t,key},trail='')=>link('t/'+key+trail,emblem(s.icon)+`<span class="info"><strong>${esc(t.title)}</strong><span class="small">${esc(s.title)} · ${esc(t.label)}</span></span>`+i('more',18),'line')
const choice=(act,active,labels)=>`<div class="choice" role="group" aria-label="${act==='mode'?'Объем материала':'Раздел предмета'}">${Object.entries(labels).map(([v,l])=>`<button data-do="${act}:${v}" aria-pressed="${v===active}">${l}</button>`).join('')}</div>`
function home(){
 renderTop()
 const all=listOf(), {s,t,key}=all.find(a=>a.key===prefs.last)||all[0]
 const saved=all.filter(x=>prefs.favorites.includes(x.key))
 const n=key=>{let count=key.topics.length;return count+' '+(count%100>=11&&count%100<=14?'тем':count%10===1?'тема':[2,3,4].includes(count%10)?'темы':'тем')}
 main.innerHTML=`<div class="home-grid"><div><h2>${prefs.last?'Продолжить':'Начать подготовку'}</h2>
  ${link('t/'+key,art+`<span class="eyebrow">${esc(s.title)} · ${esc(t.label)}</span><strong class="title ${t.title.length>16?'long-title':''}">${esc(t.title)}</strong><span class="meta">${kindName(t)} · ${prefs.modes[key]==='full'?'Подробно':'Кратко'}</span><span class="go">${prefs.last?'Читать дальше':'Открыть'} ${i('arrow',18)}</span>`,'hero')}</div>
  <div><h2>Предметы</h2><div class="tiles">${doc.subjects.map(sub=>link('s/'+sub.id,`<span class="between">${emblem(sub.icon)}${i('more',16)}</span><span><strong>${esc(sub.title)}</strong><span class="small">${n(sub)}</span></span>`,'tile')).join('')}</div></div></div>
  ${saved.length?`<section class="chunk"><h2>Закладки</h2><div class="list bookmarks">${saved.map(x=>topicRow(x)).join('')}</div></section>`:''}
  <section class="chunk"><h2>Повторить</h2><div id="weak"></div></section>`
 renderWeak()
}
function renderWeak(){
 const weak=listOf().flatMap(rec=>rec.t.questions.filter(q=>prefs.weak[rec.key]?.includes(q[0])).map(q=>({rec,q})))
 if(!weak.length){$('#weak').parentElement.remove();return}
 $('#weak').className='list bookmarks'
 $('#weak').innerHTML=weak.map(({rec,q})=>link('t/'+rec.key+'?q='+rec.t.questions.indexOf(q),i('cards')+`<span class="info"><strong>${esc(q[0])}</strong><span class="small">${esc(rec.t.title)}</span></span>`+i('more',18),'line')).join('')
}
function subject(s){
 renderTop('','Предметы',link('find',i('search'),'ico','Поиск'))
 const active=prefs.tabs[s.id]||(s.topics.some(t=>t.kind==='theory')?'theory':'defense')
 const rows=listOf().filter(r=>r.s===s&&r.t.kind===active)
 main.innerHTML=`<div class="wrap"><div class="heading">${emblem(s.icon)}<h1>${esc(s.title)}</h1></div>
 ${choice('tab',active,{theory:'Теория',defense:'Защита'})}<div class="list">${rows.map(r=>topicRow(r)).join('')||'<p class="empty">В этом разделе пока нет материалов.</p>'}</div></div>`
}
function searchPage(){
 renderTop('','Предметы')
 main.innerHTML=`<div class="wrap"><h1>Поиск</h1><label class="search">${i('search',20)}<input type="search" placeholder="Тема, предмет или фрагмент кода" aria-label="Поиск по библиотеке" autocapitalize="off" value="${esc(query)}"></label><div id="results" class="list"></div></div>`
 const inp=$('.search input')
 function results(){
   const norm=x=>x.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
   const q=norm(query)
   $('#results').innerHTML=listOf().filter(({s,t})=>norm(s.title+kindName(t)+JSON.stringify(t)).includes(q)).map(rec=>topicRow(rec,'?from=find')).join('')||'<p class="empty">Ничего не нашлось. Попробуй другое слово.</p>'
 }
 inp.oninput=()=>{query=inp.value;results()};results();if(!query)inp.focus({preventScroll:true})
}
function highlight(code){
 return code.split(/("[^\"\n]*"|\b(?:new|try|throw|return|if|while|for|else|class|void|public|private|SELECT|AS|LEFT|JOIN|ON|WHERE|FROM|IS|NULL|AND|PRIMARY|KEY|int|double|String)\b)/g).map((token,j)=>j%2?(token.startsWith('"')?'<i>'+esc(token)+'</i>':'<b>'+esc(token)+'</b>'):esc(token)).join('')
}
function markButton(){
 const on=prefs.favorites.includes(currentKey)
 return button('favorite',i('save',21,on),'ico'+(on?' saved':''),on?'Убрать закладку':'Добавить закладку')
}
function topic(rec,params){
 const {s,t,key}=rec
 currentKey=key
 const from=params.get('from')==='find'
 const mode=prefs.modes[key]||'brief'
 pageKey=key+'-'+mode
 renderTop(from?'find':current==='t/'+key&&history.state?.home?'':'s/'+s.id,from?'Поиск':history.state?.home?'Предметы':s.title,markButton())
 prefs.last=key;prefs.tabs[s.id]=t.kind;save()
 const detail=t.sections.map((p,j)=>`<section id="section-${p.id}"><h2><small>${String(j+1).padStart(2,'0')}</small>${esc(p.title)}</h2><p>${esc(p.text)}</p>
 ${p.code?'<pre><code>'+highlight(p.code)+'</code></pre>':''}
 ${(p.details||[]).map(([a,b],k)=>`<details data-index="${p.id}-${k}" ${prefs.expanded[key]?.includes(p.id+'-'+k)?'open':''}><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('')}</section>`).join('')
 main.innerHTML=`<div class="wrap"><div class="heading"><span class="eyebrow">${esc(s.title)} · ${kindName(t)} · ${esc(t.label)}</span><h1>${esc(t.title)}</h1></div>
 ${choice('mode',mode,{brief:'Кратко',full:'Подробно'})}
 ${mode==='brief'?'<ol class="brief">'+t.brief.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>':'<article class="paper">'+detail+'</article>'}
 <div id="visual" class="chunk"></div>
 <section class="panel quiz" aria-label="Самопроверка"></section>
 <div class="chunk"><label for="note" class="eyebrow">Моя заметка</label><textarea id="note" rows="3" placeholder="Что еще стоит повторить…" maxlength="4000"></textarea><p class="small">Только на этом устройстве</p></div></div>`
 if(!window.mountVisual($('#visual'),key,doc.visuals))$('#visual').remove()
 $('#note').value=prefs.notes?.[key]||''
 $('#note').oninput=e=>{(prefs.notes??={})[key]=e.target.value;save()}
 main.querySelectorAll('details').forEach(el=>el.ontoggle=()=>{
   if(!el.isConnected)return
   prefs.expanded[key]=[...main.querySelectorAll('details[open]')].map(e=>e.dataset.index);save()
 })
 const q=params.has('q')?Number(params.get('q')):null
 quiz={rec,index:q!==null&&t.questions[q]?q:0,reveal:false,count:0,hard:0}
 renderQuiz()
 if(q!==null)requestAnimationFrame(()=>$('.quiz')?.scrollIntoView())
}
function renderQuiz(){
 const {rec,index,reveal,count,hard}=quiz
 const {t}=rec,box=$('.quiz')
 if(count>=t.questions.length){
   box.innerHTML=`<div class="eyebrow">Самопроверка</div><h3>Все вопросы пройдены</h3><p class="lead">${hard?'К повторению на главной добавлено вопросов: '+hard+'.':'В этом круге ты отметил все ответы как знакомые.'}</p>${button('again','Еще раз','secondary')}`;return
 }
 const [a,b]=t.questions[index]
 box.innerHTML=`<div class="between"><div class="eyebrow">Самопроверка</div><span class="small">${count+1} / ${t.questions.length}</span></div><h3>${esc(a)}</h3>
 ${reveal?`<p class="lead">${esc(b)}</p><div class="actions">${button('hard','Повторить','secondary')}${button('know','Знаю')}</div>`:button('reveal','Показать ответ','secondary')}`
}
function assess(act){
 const {rec,index}=quiz
 if(act==='again'){Object.assign(quiz,{count:0,index:0,hard:0,reveal:false})}
 else if(act==='reveal')quiz.reveal=true
 else{
   const prompt=rec.t.questions[index][0]
   prefs.weak[rec.key]=(prefs.weak[rec.key]||[]).filter(p=>p!==prompt)
   if(act==='hard'){prefs.weak[rec.key].push(prompt);quiz.hard++}
   quiz.index=(index+1)%rec.t.questions.length;quiz.count++;quiz.reveal=false;save()
 }
 renderQuiz()
 $('.quiz').scrollIntoView({block:'nearest'})
}
function show(restore=true){
 if(!doc)return
 current=location.hash.slice(1)
 const [route,qs='']=current.split('?')
 if(pendingDoc&&!route.startsWith('t/')){doc=pendingDoc;pendingDoc=null}
 const [type,id,sub]=route.split('/')
 const rec=listOf().find(x=>x.key===id+'/'+sub)
 const course=doc.subjects.find(x=>x.id===id)
 pageKey='';currentKey='';quiz=null
 if(type==='s'&&course)subject(course)
 else if(type==='t'&&rec)topic(rec,new URLSearchParams(qs))
 else if(type==='find')searchPage()
 else home()
 if(type!=='find')main.focus({preventScroll:true})
 const dest=pageKey&&restore?prefs.scroll[pageKey]||0:0
 if(!qs.includes('q='))scrollTo(0,dest)
 document.title=type==='t'&&rec?rec.t.title+' · Pocket':course?course.title+' · Pocket':'Pocket'
}
function remember(){
 if(!pageKey)return
 prefs.scroll[pageKey]=Math.max(0,Math.round(scrollY))
 clearTimeout(scrollTimer);scrollTimer=setTimeout(save,180)
}
function exportState(){
 const data={format:'pocket-progress-1',...prefs}
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='pocket-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
async function importState(file){
 if(!file)return
 try{
  if(file.size>3000000)throw Error()
  const x=JSON.parse(await file.text())
  if(x.format!=='pocket-progress-1'||!Array.isArray(x.favorites))throw Error()
  const fresh={last:'',modes:{},favorites:[],scroll:{},weak:{},tabs:{},expanded:{},notes:{}}
  for(const {t,key} of listOf()){
   if(x.last===key)fresh.last=key
   if(x.favorites.includes(key))fresh.favorites.push(key)
   if(['brief','full'].includes(x.modes?.[key]))fresh.modes[key]=x.modes[key]
   if(typeof x.notes?.[key]==='string')fresh.notes[key]=x.notes[key].slice(0,4000)
   fresh.weak[key]=t.questions.map(pair=>pair[0]).filter(prompt=>Array.isArray(x.weak?.[key])&&x.weak[key].includes(prompt))
   for(const mode of ['brief','full']){
    const k=key+'-'+mode
    if(Number.isFinite(x.scroll?.[k]))fresh.scroll[k]=x.scroll[k]
   }
  }
  if(confirm('Заменить текущие заметки, закладки и прогресс из копии?')){prefs=fresh;save();dialog.close();show();notify('Отметки восстановлены')}
 }catch{alert('Не удалось прочитать копию Pocket. Изменения не внесены.')}
}
function panel(){
 const ready=!!shellReady&&!!stored,available=pendingDoc||registration?.waiting
 dialog.innerHTML=`<div class="between"><h2 id="dialogTitle">Библиотека</h2>${button('close',i('close'),'ico','Закрыть')}</div>
 <div class="stack"><b>${ready?'Готово без интернета':'Офлайн пока не подтвержден'}</b>
 <p class="small">${listOf().length} тем · ${Math.ceil(stored.bin.byteLength/1024)} КБ на устройстве<br>Версия от ${new Date(doc.revision).toLocaleString('ru-RU',{dateStyle:'medium',timeStyle:'short'})}</p>
 <p class="small">${working?'Проверяю обновления…':problem?esc(problem):!remoteLibrary?'Библиотека обновляется импортом файла.':!navigator.onLine?'Сети нет. Можно читать сохраненную версию.':lastCheck?'Проверено в '+new Date(lastCheck).toLocaleTimeString('ru-RU',{timeStyle:'short'}):'Проверка при подключении к сети.'}</p>
 ${available?button('apply','Применить обновление'):remoteLibrary?button('refresh',i('sync',18)+'Проверить обновления','secondary'):''}
 <input id="package" type="file" hidden>
 ${button('import-library','Загрузить библиотеку из файла','secondary')}
 <p class="small">Заметки, трудные вопросы и закладки хранятся в этом браузере. Сохрани их перед сменой устройства.</p>
 ${button('export','Сохранить отметки в файл','secondary')}
 <input id="restore" type="file" accept=".json,application/json" hidden>
 ${button('restore','Восстановить из файла','text-btn')}
 ${button('disconnect','Отключить библиотеку','text-btn danger')}</div>`
 $('#package').onchange=e=>{if(e.target.files[0])sync(true,e.target.files[0])}
 $('#restore').onchange=e=>importState(e.target.files[0])
 if(!dialog.open)dialog.showModal()
}
async function sync(manual=false,file){
 if(!file&&!remoteLibrary)return
 if(!stored||working)return
 working=true;updateBadge()
 if(manual)panel()
 try{
  if(manual&&registration)await registration.update().catch(()=>{})
  const found=await download(stored.key,file)
  lastCheck=Date.now();problem=''
  if(found){
   if(currentKey||current==='find'){pendingDoc=found;notify('Библиотека обновлена. Новая версия откроется после выхода из темы.')}
   else{doc=found;pendingDoc=null;show();notify('Новые материалы сохранены')}
  }
 }catch(e){problem=describeError(e)}
 finally{
   working=false;await refreshShell()
   if(dialog.open)panel()
 }
}
document.addEventListener('click',async e=>{
 const anchor=e.target.closest('a[href^="#"]')
 if(anchor&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey){
  e.preventDefault();remember();save()
  const url=anchor.getAttribute('href')
  history.pushState({home:anchor.classList.contains('hero')},'',url)
  show();return
 }
 const el=e.target.closest('button[data-do]')
 if(!el)return
 const [act,arg]=el.dataset.do.split(':')
 if(act==='tab'){prefs.tabs[current.split('/')[1]]=arg;save();show()}
 if(act==='mode'&&(prefs.modes[currentKey]||'brief')!==arg){remember();prefs.modes[currentKey]=arg;save();show(false)}
 if(act==='favorite'){
  const on=prefs.favorites.includes(currentKey)
  prefs.favorites=on?prefs.favorites.filter(k=>k!==currentKey):[currentKey,...prefs.favorites]
  save();el.outerHTML=markButton();notify(on?'Закладка убрана':'Закладка на главном экране')
 }
 if(['reveal','know','hard','again'].includes(act))assess(act)
 if(act==='sync'){panel();refreshShell().then(()=>{if(dialog.open)panel()})}
 if(act==='close')dialog.close()
 if(act==='refresh')sync(true)
 if(act==='apply'){
   dialog.close();if(pendingDoc){doc=pendingDoc;pendingDoc=null;show()}
   if(registration?.waiting)registration.waiting.postMessage('SKIP_WAITING')
 }
 if(act==='export')exportState()
 if(act==='import-library')$('#package').click()
 if(act==='restore')$('#restore').click()
 if(act==='disconnect'&&working){alert('Идет проверка обновлений. Повтори через несколько секунд.');return}
 if(act==='disconnect'&&!working&&confirm('Удалить с этого устройства библиотеку, ключ и все отметки? Для входа понадобится код.')){
   await localWrite(null);clearTimeout(scrollTimer);stored=null;doc=null;pageKey=''
   localStorage.removeItem(dbName);localStorage.setItem(dbName+'-logout',String(Date.now()));location.replace('./')
 }
})
dialog.addEventListener('click',e=>{if(e.target===dialog&&e.target.getBoundingClientRect().top>e.clientY)dialog.close()})
history.scrollRestoration='manual'
window.addEventListener('popstate',()=>show())
window.addEventListener('scroll',remember,{passive:true})
window.addEventListener('pagehide',()=>{if(doc){remember();save()}})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&doc){remember();save()}
 else if(!document.hidden&&Date.now()-lastCheck>60000)sync()
})
window.addEventListener('online',()=>sync())
function forget(){
  clearTimeout(scrollTimer);stored=null;doc=null;pendingDoc=null;pageKey=''
  location.replace('./')
}
window.addEventListener('storage',e=>{if(doc&&e.key===dbName+'-logout')forget()})
window.addEventListener('pageshow',async e=>{if(e.persisted&&stored&&!(await localRead()))forget()})
async function boot(){
 getPref();initWorker()
 try {
  await openDatabase()
  stored=await localRead()
  if(stored){
    try{doc=await unpack(stored.bin,stored.key)}catch{await localWrite(null);stored=null;unlock('Нужно подключить библиотеку повторно.');return}
    show();sync()
  }else unlock()
 }catch{unlock('Проверь, разрешено ли браузеру хранить данные этого сайта.')}
}
boot()

})();