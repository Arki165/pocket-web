(() => {
'use strict';
const remoteLibrary=true;
const paths={plus:'M5 12h14M12 5v14',edit:'m15 5 4 4M4 20l5-1L21 7l-4-4L5 15z',calendar:'M4 5h16v16H4z M4 10h16 M8 3v4m8-4v4m-8 7h3m-3 3h7',external:'M7 17 18 6M8 6h10v10',home:'M3 9 12 2l9 7v11q0 1-1 1h-5v-8H9v8H4q-1 0-1-1z',folder:'M2 5q0-2 2-2h6l3 3h7q2 0 2 2v10q0 2-2 2H4q-2 0-2-2z M2 10h20',cards:'M4 13 2 5l13-3 1 4M8 8h13v13H8z M11 13h7m-7 4h4',check:'M4 12l5 5L20 6',sync:'M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5M20 14A8 8 0 0 1 6 18l-2-3m0 5v-5h5',bolt:'M14 2 4 14h7l-1 8 10-12h-7z',back:'m15 5-7 7 7 7',more:'m9 5 7 7-7 7',arrow:'M3 12h17m-7-7 7 7-7 7',search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0zm-2 5 6 6',save:'M6 3h12v18l-6-4-6 4z',book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',db:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 1 0 18 0V6M3 12a9 3 0 1 0 18 0',net:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM12 8v4M5 16v-4h14v4',os:'M2 4h20v13H2zM12 17v4m-5 0h10M6 8l2 2-2 2m5 0h4',ok:'M21 12a9 9 0 1 1-9-9q2 0 3 .6M8 11l4 4 9-10',cloud:'M5 17a5 5 0 0 1 1-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8M9 15l3 3 5-6',wifi:'M3 3l18 18M3 8a15 15 0 0 1 3-2m4-1q6-1 11 3M6 12q2-2 4-2m5 0 3 2M9 16q3-2 6 0M12 20v.2',close:'M5 5l14 14m0-14L5 19',down:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5'}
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
    if(controlled){
      const active=document.querySelector('dialog[open]')
      if(active)active.addEventListener('close',()=>location.reload(),{once:true})
      else location.reload()
      return
    }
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
const parseCalendar = (() => {
  const maxBytes = 2 * 1024 * 1024
  const maxEvents = 1000
  const localZone = 'Asia/Irkutsk'
  const eventFields = new Set([
    'DTSTART', 'UID', 'SUMMARY', 'LOCATION', 'STATUS',
    'RRULE', 'RDATE', 'EXDATE', 'EXRULE', 'RECURRENCE-ID'
  ])
  const recurrenceFields = ['RRULE', 'RDATE', 'EXDATE', 'EXRULE', 'RECURRENCE-ID']
  const invalidFile = () => Error('Не удалось прочитать файл .ics.')

  function checkSize(text) {
    let bytes = 0
    for (const char of text) {
      const code = char.codePointAt(0)
      bytes += code < 0x80 ? 1 : code < 0x800 ? 2 : code < 0x10000 ? 3 : 4
      if (bytes > maxBytes) throw Error('Размер файла .ics превышает 2 МБ.')
    }
  }

  function unfoldLines(text) {
    const lines = []
    for (const line of text.replace(/^\uFEFF/, '').split(/\r\n|\n|\r/)) {
      if (/^[ \t]/.test(line) && lines.length) lines[lines.length - 1] += line.slice(1)
      else lines.push(line)
    }
    return lines
  }

  function readField(line, name) {
    let quoted = false
    let start = name.length + 1
    const params = new Map()
    for (let index = name.length; index < line.length; index++) {
      const char = line[index]
      if (char === '"') quoted = !quoted
      if (quoted || (char !== ':' && char !== ';')) continue
      if (name === 'DTSTART' && index >= start) {
        const parameter = line.slice(start, index)
        const equals = parameter.indexOf('=')
        const key = (equals < 0 ? parameter : parameter.slice(0, equals)).toUpperCase()
        if (key === 'TZID' || key === 'VALUE') {
          if (equals < 0 || params.has(key)) return null
          const value = parameter.slice(equals + 1)
          params.set(key, value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value)
        }
      }
      if (char === ':') return {value: line.slice(index + 1), params}
      start = index + 1
    }
    return null
  }

  function timestamp(year, month, day, hour, minute, second) {
    const date = new Date(0)
    date.setUTCFullYear(year, month - 1, day)
    date.setUTCHours(hour, minute, second, 0)
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day || date.getUTCHours() !== hour ||
        date.getUTCMinutes() !== minute || date.getUTCSeconds() !== second) return NaN
    return date.getTime()
  }

  function zonedParts(formatter, instant) {
    const parts = Object.fromEntries(formatter.formatToParts(instant).map(part => [part.type, part.value]))
    const year = parts.era === 'BC' ? 1 - Number(parts.year) : Number(parts.year)
    return [year, Number(parts.month), Number(parts.day), Number(parts.hour), Number(parts.minute), Number(parts.second)]
  }

  function formatterFor(zone, cache) {
    if (!cache.has(zone)) {
      let formatter = null
      try {
        formatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: zone, calendar: 'gregory', numberingSystem: 'latn', era: 'short',
          year: 'numeric', month: '2-digit', day: '2-digit',
          hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
        })
      } catch {
        // A TZID defined only by VTIMEZONE cannot be resolved by Intl.
      }
      cache.set(zone, formatter)
    }
    return cache.get(zone)
  }

  function zonedInstant(formatter, localTime) {
    let first = Infinity
    const sampleRange = 36 * 60 * 60 * 1000
    // Sample on both sides of clock changes and confirm candidates by round trip.
    for (const offset of [-sampleRange, 0, sampleRange]) {
      const sample = localTime + offset
      const candidate = localTime - (timestamp(...zonedParts(formatter, sample)) - sample)
      if (Number.isFinite(candidate) && timestamp(...zonedParts(formatter, candidate)) === localTime) {
        first = Math.min(first, candidate)
      }
    }
    return first
  }

  function readStart(field, formatters) {
    if (!field) return null
    const kind = field.params.get('VALUE')?.toUpperCase()
    const zone = field.params.get('TZID')
    const match = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/i.exec(field.value.trim())
    if (!match) return null
    const [, y, m, d, h, min, s, utc] = match
    const allDay = h === undefined
    if ((kind !== undefined && kind !== (allDay ? 'DATE' : 'DATE-TIME')) ||
        (zone !== undefined && (allDay || utc || !zone || zone.length > 100))) return null
    let parts = [Number(y), Number(m), Number(d), Number(h ?? 0), Number(min ?? 0), Number(s ?? 0)]
    let instant = timestamp(...parts)
    if (parts[0] < 1 || !Number.isFinite(instant)) return null
    if (zone !== undefined) {
      const source = formatterFor(zone, formatters)
      if (!source) return null
      instant = zonedInstant(source, instant)
      if (!Number.isFinite(instant)) return null
    }
    if (utc || zone !== undefined) {
      const target = formatterFor(localZone, formatters)
      if (!target) return null
      parts = zonedParts(target, instant)
      if (parts[0] < 1 || parts[0] > 9999) return null
    }
    const [year, month, day, hour, minute] = parts
    const pad = (number, width = 2) => String(number).padStart(width, '0')
    return {date: `${pad(year, 4)}-${pad(month)}-${pad(day)}`, time: allDay ? '' : `${pad(hour)}:${pad(minute)}`}
  }

  function unescapeText(value) {
    return value.replace(/\\([nN,;:\\])/g, (_, char) => char.toLowerCase() === 'n' ? '\n' : char)
  }

  function readLabel(value, limit) {
    const entities = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' '}
    const decodeEntities = text => text.replace(/&(amp|lt|gt|quot|apos|nbsp|#(?:\d{1,7}|x[\da-f]{1,6}));/gi, (_, entity) => {
      const key = entity.toLowerCase()
      if (!key.startsWith('#')) return entities[key]
      const number = key.startsWith('#x') ? parseInt(key.slice(2), 16) : Number(key.slice(1))
      return number <= 0x10ffff ? String.fromCodePoint(number) : ''
    })
    const plain = decodeEntities(decodeEntities(unescapeText(value)))
    const compact = plain.replace(/[\p{Cc}\p{Cf}]/gu, '')
      .replace(/%([\da-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    if (/(?:https?\s*:|[:\/\\][\/\\]{2}|\/\/[^\s]|\bwww\.|\b(?:mailto|data|javascript)\s*:|[?&][^\s&=]{1,60}=|\b[\w-]*(?:token|sesskey|secret|signature|api[_-]?key)\s*[:=])/i.test(compact) ||
        /<\s*\/?\s*(?:script|style|iframe|object|svg)\b/i.test(compact)) return ''
    return plain.replace(/<[^<>]*>/g, ' ')
      .replace(/[\s\p{Cc}\p{Cf}]+/gu, ' ').trim().slice(0, limit).replace(/[\uD800-\uDBFF]$/, '').trimEnd()
  }

  function eventKey(fields, event) {
    const sourceUid = unescapeText(fields.get('UID')?.value ?? '').trim()
    const source = sourceUid ? 'uid\0' + sourceUid : 'event\0' + JSON.stringify([event.date, event.time, event.title])
    let hash = 0xcbf29ce484222325n
    for (let index = 0; index < source.length; index++) {
      hash = BigInt.asUintN(64, (hash ^ BigInt(source.charCodeAt(index))) * 0x100000001b3n)
    }
    return hash.toString(16).padStart(16, '0')
  }

  function readEvent(fields, formatters) {
    if (!fields || fields.get('STATUS')?.value.trim().toUpperCase() === 'CANCELLED' ||
        recurrenceFields.some(name => fields.has(name))) return null
    const start = readStart(fields.get('DTSTART'), formatters)
    const title = readLabel(fields.get('SUMMARY')?.value ?? '', 140)
    if (!start || !title) return null
    const place = readLabel(fields.get('LOCATION')?.value ?? '', 90)
    const event = {title, ...start, place}
    return {uid: eventKey(fields, event), ...event}
  }

  return function parseCalendar(text) {
    if (typeof text !== 'string') throw invalidFile()
    checkSize(text)
    const events = []
    const seen = new Set()
    const formatters = new Map()
    const components = []
    let opened = false
    let eventCount = 0
    let skipped = 0
    let fields = null
    for (const line of unfoldLines(text)) {
      if (!line.trim()) continue
      const marker = /^(BEGIN|END):([a-z0-9-]+)$/i.exec(line)
      if (marker) {
        const type = marker[2].toUpperCase()
        if (marker[1].toUpperCase() === 'BEGIN') {
          if (components.length === 0) {
            if (opened || type !== 'VCALENDAR') throw invalidFile()
            opened = true
          } else if (type === 'VCALENDAR') throw invalidFile()
          if (components.length === 1 && type === 'VEVENT') {
            eventCount++
            fields = eventCount <= maxEvents ? new Map() : null
          }
          components.push(type)
        } else {
          if (components.pop() !== type) throw invalidFile()
          if (components.length === 1 && type === 'VEVENT') {
            const event = readEvent(fields, formatters)
            if (!event || seen.has(event.uid)) skipped++
            else {
              seen.add(event.uid)
              events.push(event)
            }
            fields = null
          }
        }
        continue
      }
      if (!components.length || /^(BEGIN|END)[:;]/i.test(line)) throw invalidFile()
      const name = /^[a-z0-9-]+(?=[:;])/i.exec(line)?.[0].toUpperCase()
      if (!name) {
        if (components.length === 1) throw invalidFile()
        if (components.length === 2) fields = null
      }
      if (!fields || components.length !== 2) continue
      if (!eventFields.has(name)) continue
      const field = readField(line, name)
      if (!field || fields.has(name)) fields = null
      else fields.set(name, field)
    }
    if (!opened || components.length) throw invalidFile()
    return {events, skipped}
  }
})()

;
// Задания и расписание остаются на устройстве. Страницы с конспектами их не перезаписывают.
const school=null
const tasksKey=dbName+'-tasks', weekKey=dbName+'-weeks'
const irkutsk=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Irkutsk',year:'numeric',month:'2-digit',day:'2-digit'})
const todayInTown=()=>irkutsk.format(Date.now())
const atDay=d=>new Date(d+'T00:00:00Z')
const dayLabel=(d,opts={day:'numeric',month:'long'})=>atDay(d).toLocaleDateString('ru-RU',{timeZone:'UTC',...opts})
const shiftDay=(d,n)=>new Date(+atDay(d)+n*86400000).toISOString().slice(0,10)
const weekStart=d=>shiftDay(d,-((atDay(d).getUTCDay()+6)%7))
const niceDay=d=>d===todayInTown()?'Сегодня':d===shiftDay(todayInTown(),1)?'Завтра':dayLabel(d,{day:'numeric',month:'short',...(d.slice(0,4)!==todayInTown().slice(0,4)?{year:'numeric'}:{})})
const taskWhen=x=>niceDay(x.date)+(x.time?' · '+x.time:'')
function validDay(d){
 return typeof d==='string'&&/^(19|20|21)\d{2}-\d\d-\d\d$/.test(d)&&Number.isFinite(+atDay(d))&&shiftDay(d,0)===d
}
const allowedTime=t=>typeof t==='string'&&(!t||/^([01]\d|2[0-3]):[0-5]\d$/.test(t))
function checkTasks(entries){
 if(!Array.isArray(entries)||entries.length>700)throw Error('Слишком много заданий')
 const ids=new Set()
 return entries.map(({id,title,date,time,topic,note,done})=>{
  if(typeof id!=='string'||!/^[\w.-]{1,100}$/.test(id)||ids.has(id)||
    typeof title!=='string'||!title.trim()||title.length>140||!validDay(date)||!allowedTime(time)||
    typeof topic!=='string'||(topic&&!/^[a-z][a-z0-9-]{0,60}(\/[a-z][a-z0-9-]{0,60})?$/.test(topic))||
    typeof note!=='string'||note.length>1000||typeof done!=='boolean')throw Error('Запись не прошла проверку')
  ids.add(id)
  return {id,title,date,time,topic,note,done}
 })
}
function taskList(){
 try{return checkTasks(JSON.parse(localStorage.getItem(tasksKey)||'[]')).sort((a,b)=>(a.date+(a.time||'24:00')).localeCompare(b.date+(b.time||'24:00')))}
 catch{return null}
}
function setTasks(items){
 if(!doc||!stored)throw Error('Открой библиотеку заново.')
 if(items.length>700)throw Error('Лимит в 700 записей. Удали ненужные выполненные задания.')
 try{localStorage.setItem(tasksKey,JSON.stringify(checkTasks(items)))}
 catch{throw Error('Не удалось сохранить задания. Проверь дату и свободное место.')}
}
function planPreview(){
 const task=taskList()?.find(t=>!t.done)
 const date=task?.date||todayInTown()
 const label=task?taskWhen(task):'К парам'
 return link('plan',`<span class="date-stamp"><b>${dayLabel(date,{day:'numeric'})}</b>${dayLabel(date,{weekday:'short'})}</span>
 <span class="peek-copy"><strong>${esc(label)}</strong><span>${task?esc(task.title):'Расписание и задания'}</span></span>${i('more',18)}`,'peek'+(task&&task.date<todayInTown()?' late':''),'К парам · '+esc(task?label+' · '+task.title:'Расписание и задания'))
}
const planButton=(act,label,cls='text-btn',aria='')=>`<button type="button" class="${cls}" data-plan="${act}" ${aria?'aria-label="'+esc(aria)+'"':''}>${label}</button>`
const outside=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="outside">${label}${i('external',16)}</a>`
const taskDialog=()=>document.getElementById('planner')
let planTab='',weekViewed='',requestNumber=0
function planPage(){
 renderTop('','Предметы',planButton('add',i('plus',18)+'Добавить','mini'))
 const items=taskList()
 if(!planTab)planTab=school&&!items?.some(x=>!x.done)?'week':'tasks'
 main.innerHTML=`<div class="wrap plan"><h1>К парам</h1>
 <div class="choice" role="group" aria-label="К парам">
 <button data-plan="tasks" aria-pressed="${planTab==='tasks'}">Задания</button>
 <button data-plan="week" aria-pressed="${planTab==='week'}">Расписание</button></div><div id="agenda"></div></div>`
 if(planTab==='week')showWeek()
 else showTasks(items)
}
function targetInfo(key){
 const rec=listOf().find(x=>x.key===key)
 if(rec)return {url:'t/'+rec.key+'?from=plan',name:rec.t.title}
 const s=doc.subjects.find(x=>x.id===key)
 return s?{url:'s/'+s.id+'?from=plan',name:s.title}:null
}
function showTasks(items=taskList()){
 const box=$('#agenda')
 if(!items){box.innerHTML='<p class="notice">Не удалось прочитать задания. Данные оставлены на устройстве.</p>';return}
 const open=items.filter(t=>!t.done),done=items.filter(t=>t.done)
 const row=x=>{
   const target=targetInfo(x.topic)
   return `<div class="task-row${x.done?' finished':''}" data-id="${x.id}">
     ${planButton('toggle',x.done?i('check',16):'','task-toggle',x.done?'Вернуть в работу':'Отметить выполненным')}
     <div class="task-content">
      <button type="button" class="task-edit" data-plan="edit"><span class="due${!x.done&&x.date<todayInTown()?' overdue':''}">${esc(taskWhen(x))}</span><strong>${esc(x.title)}</strong>
       ${x.note?'<span class="small task-note">'+esc(x.note)+'</span>':''}</button>
      ${target?link(target.url,i('book',17)+esc(target.name),'task-topic'):''}
     </div>${planButton('edit',i('edit',18),'ico task-pen','Изменить задание')}</div>`
 }
 box.innerHTML=`${open.length?'<div class="list">'+open.map(row).join('')+'</div>':
  '<div class="plan-empty"><span class="emblem">'+i(done.length?'ok':'book')+'</span><h3>'+(done.length?'На сегодня всё готово':'Заданий пока нет')+'</h3><p class="small">Добавь задание и выбери конспект, который пригодится на паре.</p></div>'}
 ${done.length?'<details id="completed"><summary>Выполнено · '+done.length+'</summary><div class="list">'+done.reverse().map(row).join('')+'</div></details>':''}
 <section class="moodle"><h2>Moodle</h2><p class="small">Скачай календарь в формате .ics и выбери нужные события. При изменении сроков загрузи файл заново.</p>
 <div class="plan-options">${outside('https://el.istu.edu/calendar/export.php','Экспорт в Moodle') }${planButton('import',i('down',17)+'Выбрать .ics','mini')}</div>
 <input id="ics-file" type="file" accept=".ics,text/calendar" hidden></section>
 <p class="small local-info">Задания хранятся на этом устройстве. Время иркутское.</p>`
 $('#ics-file').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)pickCalendar(f)}
}
function planModal(title,content){
 const modal=taskDialog()
 modal.innerHTML=`<div class="between"><h2 id="planTitle">${esc(title)}</h2>${planButton('cancel',i('close'),'ico','Закрыть')}</div>
 <form class="stack">${content}<p role="alert" class="notice"></p></form>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 return modal.querySelector('form')
}
function planError(msg){
 if(taskDialog().open)taskDialog().querySelector('[role=alert]').textContent=msg
 else notify(msg)
}
function commitTasks(items,msg){
 try{setTasks(items)}catch(e){planError(e.message);return}
 taskDialog().close()
 planTab='tasks'
 if(current==='plan'){
   planPage()
 }
 notify(msg)
}
function editTask(entry={}){
 const chosen=entry.topic||''
 const option=(val,label)=>`<option value="${val}" ${chosen===val?'selected':''}>${esc(label)}</option>`
 const options=doc.subjects.map(s=>`<optgroup label="${esc(s.title)}">${option(s.id,s.title+' · весь предмет')}${s.topics.map(t=>option(s.id+'/'+t.id,t.label+' · '+t.title)).join('')}</optgroup>`).join('')
 const form=planModal(entry.id?'Изменить задание':'Новое задание',`
 <label>Что сделать<input name="title" value="${esc(entry.title||'')}" maxlength="140" placeholder="Например, защитить ЛР 4" required></label>
 <div class="date-time"><label>К какому дню<input type="date" name="date" min="1900-01-01" max="2199-12-31" required value="${entry.date||todayInTown()}"></label>
 <label>Время<input type="time" name="time" value="${entry.time||''}"></label></div>
 <label>Материал<select name="topic"><option value="">Без привязки</option>${options}</select></label>
 <label>Заметка<textarea name="note" rows="2" maxlength="1000" placeholder="Что взять с собой, что спросят…">${esc(entry.note||'')}</textarea></label>
 <button class="primary" type="submit">Сохранить</button>${entry.id?planButton('delete','Удалить задание','text-btn danger'):''}`)
 const remove=form.querySelector('[data-plan="delete"]')
 if(remove)remove.onclick=()=>{
   if(!confirm('Удалить это задание?'))return
   const items=taskList()
   if(items&&JSON.stringify(items.find(x=>x.id===entry.id))!==JSON.stringify(entry)){planError('Задание изменилось в другой вкладке. Открой его заново.');return}
   if(items)commitTasks(items.filter(x=>x.id!==entry.id),'Задание удалено')
 }
 form.onsubmit=e=>{
   e.preventDefault()
   const data=Object.fromEntries(new FormData(form))
   data.title=data.title.trim();data.note=data.note.trim()
   if(!data.title){planError('Напиши, что нужно сделать.');return}
   const items=taskList()
   if(!items){planError('Не удалось прочитать старые задания.');return}
   const pos=items.findIndex(x=>x.id===entry.id)
   if(entry.id&&pos<0){planError('Запись уже удалена.');return}
   if(entry.id&&JSON.stringify(items[pos])!==JSON.stringify(entry)){planError('Задание изменилось в другой вкладке. Открой его заново.');return}
   if(pos<0)items.push({...data,id:'t-'+crypto.randomUUID(),done:false})
   else items[pos]={...items[pos],...data}
   commitTasks(items,'Сохранено в «К парам»')
 }
}
function matchCourse(name){
 const value=name.toLowerCase().replaceAll('ё','е')
 const aliases={oop:['объектно-ориентированное программирование','объектно ориентированное программирование'],net:['инфокоммуникационные системы и сети','компьютерные сети'],db:['базы данных'],os:['операционные системы']}
 return doc.subjects.find(s=>[s.title.toLowerCase(),...(aliases[s.id]||[])].some(label=>label.length>4?value.includes(label):value.split(/[^а-яa-z0-9]+/).includes(label)))?.id||''
}
async function pickCalendar(file){
 try{
   if(file.size>2097152)throw Error('Выбери файл .ics до 2 МБ.')
   const text=await file.text()
   if(!doc||current!=='plan'||taskDialog().open||planTab!=='tasks')return
   const {events,skipped}=parseCalendar(text)
   const items=taskList()
   if(!items)throw Error('Проверь сохраненные задания.')
   const available=events.filter(x=>validDay(x.date)&&allowedTime(x.time)).sort((a,b)=>a.date.localeCompare(b.date)||a.time.localeCompare(b.time))
   if(!available.length)throw Error('Подходящих событий нет. Нужен .ics с разовыми событиями.')
   const choices=available.map(x=>{
     const old=items.find(t=>t.id==='ics-'+x.uid)
     const changed=old&&(old.date!==x.date||old.time!==x.time)
     return {...x,old,changed}
   })
   const form=planModal('Из календаря',`<p class="small">Выбери события. У знакомых заданий можно обновить срок. Заметки и привязки сохранятся. Время иркутское.</p>
     ${skipped||available.length!==events.length?'<p class="small">Пропущено повторов или неподдерживаемых событий: '+(skipped+events.length-available.length)+'.</p>':''}
     <div class="event-list">${choices.map((x,k)=>`<label class="event-check"><input type="checkbox" value="${k}" ${x.old&&!x.changed?'disabled':x.date>=todayInTown()?'checked':''}>
      <span>${esc(x.title)}<small>${esc(taskWhen(x))}${x.old?x.changed?' · новый срок':' · уже добавлено':''}</small></span></label>`).join('')}</div>
     <button class="primary" type="submit">Сохранить выбранные</button>`)
   form.onsubmit=e=>{
     e.preventDefault()
     const selected=[...form.querySelectorAll('input:checked:not(:disabled)')].map(input=>choices[Number(input.value)])
     if(!selected.length){planError('Выбери новые события или закрой окно.');return}
     const currentItems=taskList()
     if(!currentItems){planError('Не удалось прочитать задания.');return}
     for(const x of selected){
       const id='ics-'+x.uid, old=currentItems.find(t=>t.id===id)
       if(old){old.date=x.date;old.time=x.time}
       else currentItems.push({id,date:x.date,time:x.time,title:x.title,note:x.place||'',topic:matchCourse(x.title),done:false})
     }
     commitTasks(currentItems,'Сохранено событий: '+selected.length)
   }
 }catch(e){notify(e.message||'Не удалось открыть календарь')}
}
let weekData=[]
function normalWeek(data,first){
 if(data?.monday!==first||!Array.isArray(data.lessons)||data.lessons.length>180)throw Error()
 for(const x of data.lessons){
  if(!validDay(x.date)||weekStart(x.date)!==first||!allowedTime(x.time)||!x.time||
   !['title','kind','place','group','note'].every(k=>typeof x[k]==='string'&&x[k].length<800))throw Error()
 }
 return data.lessons
}
function cachedWeeks(){
 try{
   const data=JSON.parse(localStorage.getItem(weekKey)||'[]')
   return data.filter(w=>validDay(w.monday)&&Number.isSafeInteger(w.saved)&&normalWeek(w,w.monday)).slice(0,5)
 }catch{return []}
}
function weekHTML(data){
 const today=todayInTown()
 weekData=data.lessons
 if(!weekData.length)return '<p class="empty">На эту неделю в расписании ИРНИТУ нет занятий.</p>'
 let day=''
 return weekData.map((x,j)=>{
   const target=targetInfo(matchCourse(x.title)), fresh=day!==x.date
   day=x.date
   const info=[x.kind,x.place,x.group.replace(school.group,'').trim()].filter(Boolean).join(' · ')
   return `${fresh?'<h3 class="day-name'+(day===today?' current-day':'')+'">'+dayLabel(day,{weekday:'long',day:'numeric',month:'long'})+'</h3>':''}
    <article class="lesson"><time>${esc(x.time)}</time><div>
     ${target?link(target.url,esc(x.title),'lesson-name'): '<strong>'+esc(x.title)+'</strong>'}
     <p class="small">${esc(info)}</p>${x.note?'<p class="move-note">'+esc(x.note)+'</p>':''}</div>
     ${planButton('lesson-'+j,i('plus',18),'ico','Задание к паре в '+x.time+' · '+x.title)}</article>`
 }).join('')
}
async function showWeek(force=false){
 const box=$('#agenda'),token=++requestNumber
 if(!school){
   box.innerHTML=`<div class="plan-empty"><h3>Расписание ИРНИТУ</h3><p class="small">На этом сайте расписание доступно по ссылке. Выбери свою группу на сайте университета.</p>${outside('https://www.istu.edu/raspisanie/','Открыть расписание')}</div>`
   return
 }
 const start=weekStart(todayInTown())
 const day=weekViewed||start
 const weeks=cachedWeeks(),cached=weeks.find(x=>x.monday===day)
 const dateText=dayLabel(day,{day:'numeric',month:'short'})+' — '+dayLabel(shiftDay(day,6),{day:'numeric',month:'short'})
 const web=school.url+day.split('-').reverse().join('.')+'/'
 box.innerHTML=`<div class="week-nav">${planButton('prev',i('back'),'ico','Предыдущая неделя')}<div><b>${dateText}</b>
  <span class="small">${esc(school.group)} · Иркутск</span></div>${planButton('next',i('more'),'ico','Следующая неделя')}</div>
  <div class="between week-top">${outside(web,'На сайте ИРНИТУ') }${day===start?'':planButton('now','К этой неделе')}</div>
  <p id="week-status" aria-live="polite" class="small"></p><div id="period"></div>`
 box.querySelector('[data-plan="prev"]').disabled=day<=shiftDay(start,-56)
 box.querySelector('[data-plan="next"]').disabled=day>=shiftDay(start,56)
 const status=$('#week-status'),period=$('#period')
 const valid=()=>doc&&token===requestNumber&&box.isConnected&&planTab==='week'&&current==='plan'
 function paint(data,reason=''){
   const stamp=data?new Date(data.saved).toLocaleString('ru-RU',{timeZone:'Asia/Irkutsk',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''
   status.innerHTML='<span>'+esc(reason+(data?'Сохранено '+stamp:''))+'</span>'+planButton('reload',i('sync',16),'ico','Обновить расписание')
   period.innerHTML=data?weekHTML(data):''
 }
 if(cached)paint(cached)
 else{weekData=[];status.textContent='Загружаю расписание…'}
 if(!navigator.onLine){paint(cached,cached?'Без сети. ':'Без сети. Эта неделя ещё не сохранена.');return}
 if(!force&&cached&&Date.now()-cached.saved<15*60000&&cached.saved<=Date.now())return
 if(cached)status.textContent='Проверяю изменения…'
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),11500)
 try{
   const result=await fetch('./week?monday='+day,{cache:'no-store',signal:controller.signal,redirect:'error'})
   if(!result.ok)throw Error()
   const json=await result.json()
   const data={monday:day,lessons:normalWeek(json,day),saved:Date.now()}
   if(!valid())return
   try{localStorage.setItem(weekKey,JSON.stringify([data,...cachedWeeks().filter(x=>x.monday!==day)].slice(0,5)));paint(data)}
   catch{period.innerHTML=weekHTML(data);status.textContent='Не удалось сохранить неделю без сети.'}
 }catch{if(valid())paint(cached,cached?'Не удалось обновить. ':'Не удалось получить неделю. Открой сайт ИРНИТУ или повтори попытку.')}
 finally{clearTimeout(timeout)}
}
function planClick(e){
 if(!doc)return
 const btn=e.target.closest('button[data-plan]')
 if(!btn)return
 const act=btn.dataset.plan
 if(act==='cancel'){taskDialog().close();return}
 if(act==='tasks'||act==='week'){planTab=act;planPage();return}
 if(act==='add'){editTask();return}
 if(act==='schedule-topic'){editTask({topic:currentKey,title:'Повторить «'+quiz.rec.t.title+'»'});return}
 if(act==='edit'||act==='toggle'){
   const items=taskList(),entry=items?.find(t=>t.id===btn.closest('[data-id]')?.dataset.id)
   if(!entry){notify('Задание изменено в другой вкладке.');planPage();return}
   if(act==='edit')editTask(entry)
   else{entry.done=!entry.done;commitTasks(items,entry.done?'Выполнено':'Снова в работе')}
 }
 if(act==='import')$('#ics-file').click()
 if(['prev','next','now','reload'].includes(act)){
   weekViewed=act==='now'?'':shiftDay(weekViewed||weekStart(todayInTown()),act==='prev'?-7:act==='next'?7:0)
   showWeek(act==='reload')
 }
 if(act.startsWith('lesson-')){
   const x=weekData[Number(act.slice(7))]
   if(x){
     const topic=matchCourse(x.title),course=doc.subjects.find(s=>s.id===topic)
     editTask({topic,title:('Подготовиться · '+(course?.title||x.title)).slice(0,140),date:x.date,time:x.time,note:[x.kind,x.place,x.group.replace(school.group,'').trim()].filter(Boolean).join(' · ').slice(0,1000)})
   }
 }
}
document.addEventListener('click',planClick)
window.addEventListener('storage',e=>{
 if(e.key!==tasksKey||!doc||taskDialog().open)return
 if(current==='plan'&&planTab==='tasks')showTasks()
 if(!current)home()
})

;
const $=q=>document.querySelector(q), head=$('header'), main=$('main'), dialog=$('#library-panel')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const listOf=()=>doc.subjects.flatMap(s=>s.topics.map(t=>({s,t,key:s.id+'/'+t.id})))
const link=(url,inside,cls,alt='')=>`<a href="#${url}" class="${cls}" ${alt?'aria-label="'+esc(alt)+'"':''}>${inside}</a>`
const button=(act,inside,cls='primary',alt='')=>`<button type="button" class="${cls}" data-do="${act}" ${alt?'aria-label="'+esc(alt)+'"':''}>${inside}</button>`
const brand=`<span class="brand">${mark}Pocket</span>`
const defaultPrefs=()=>({last:'',modes:{},favorites:[],scroll:{},weak:{},tabs:{},expanded:{},notes:{}})
let prefs=defaultPrefs(),baseline=defaultPrefs(),lastState=null
let current='',currentKey='',pendingDoc,query='',toastTimer,scrollTimer,pageKey='',quiz
function trackPrefs(raw){
 lastState=raw
 prefs=Object.assign(defaultPrefs(),JSON.parse(raw||'{}'))
 baseline=structuredClone(prefs)
}
const getPref=()=>{try{trackPrefs(localStorage.getItem(dbName))}catch{}}
function save(){
 if(!doc||!stored)return
 try{
   const raw=localStorage.getItem(dbName)
   if(raw!==lastState){
     const next=Object.assign(defaultPrefs(),JSON.parse(raw||'{}'))
     if(prefs.last!==baseline.last)next.last=prefs.last
     for(const k of ['modes','scroll','weak','tabs','expanded','notes']){
       for(const [id,value] of Object.entries(prefs[k])){
         if(JSON.stringify(value)!==JSON.stringify(baseline[k][id]))next[k][id]=value
       }
     }
     const keep=new Set(next.favorites)
     for(const key of baseline.favorites)if(!prefs.favorites.includes(key))keep.delete(key)
     for(const key of prefs.favorites)if(!baseline.favorites.includes(key))keep.add(key)
     next.favorites=[...keep]
     prefs=next
   }
   const value=JSON.stringify(prefs)
   if(value!==raw)localStorage.setItem(dbName,value)
   if(value!==lastState){lastState=value;baseline=structuredClone(prefs)}
   return true
 }catch{notify('Не удалось сохранить изменения. Проверь свободное место.');return false}
}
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
   <p class="lead">${remoteLibrary?'Открой на Mac файл Pocket-access.html. Нажми «Скопировать код» и вставь его сюда.':'Выбери файл Pocket.bin из «Файлов» и вставь код из личной карточки. Обе вещи нужны только при подключении.'}</p>
   <form id="unlock" novalidate>${remoteLibrary?'':'<label for="package">Файл библиотеки</label><input id="package" type="file" required>'}<label for="key">Код подключения</label><input id="key" type="password" placeholder="22 знака" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="none" required>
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
     if(!$('#key').value.trim()){ $('#key').focus();throw Error('Код из 22 знаков находится в карточке Pocket-access.html на Mac.') }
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
  ${link('t/'+key,art+`<span class="eyebrow">${esc(s.title)} · ${esc(t.label)}</span><strong class="title ${t.title.length>16?'long-title':''}">${esc(t.title)}</strong><span class="meta">${kindName(t)} · ${prefs.modes[key]==='full'?'Подробно':'Кратко'}</span><span class="go">${prefs.last?'Читать дальше':'Открыть'} ${i('arrow',18)}</span>`,'hero')}${planPreview()}</div>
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
function subject(s,viaPlan=false){
 renderTop(viaPlan?'plan':'',viaPlan?'К парам':'Предметы',link('find',i('search'),'ico','Поиск'))
 const active=prefs.tabs[s.id]||(s.topics.some(t=>t.kind==='theory')?'theory':'defense')
 const rows=listOf().filter(r=>r.s===s&&r.t.kind===active)
 main.innerHTML=`<div class="wrap"><div class="heading">${emblem(s.icon)}<h1>${esc(s.title)}</h1></div>
 ${choice('tab',active,{theory:'Теория',defense:'Защита'})}<div class="list">${rows.map(r=>topicRow(r)).join('')||'<p class="empty">В этом разделе пока нет материалов.</p>'}</div></div>`
}
function searchPage(){
 renderTop('','Предметы')
 main.innerHTML=`<div class="wrap"><h1>Поиск</h1><label class="search">${i('search',20)}<input type="search" placeholder="Тема, заметка или фрагмент кода" aria-label="Поиск по библиотеке" autocapitalize="off" value="${esc(query)}"></label><div id="results" class="list"></div></div>`
 const inp=$('.search input')
 const norm=x=>x.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').replace(/л(?:абораторн(?:ая|ую|ой)(?: работ[аыу])?|аб|р) *(\d+)/g,'лр$1').trim()
 const index=listOf().map(rec=>{
   const {s,t,key}=rec
   const title=norm([s.title,t.label,t.title,kindName(t),({db:'БД SQL',oop:'Java',os:'ОС',net:'ИКСС'})[s.id]||''].join(' '))
   const body=norm([title,prefs.notes?.[key],...t.brief,...t.sections.flatMap(p=>[p.title,p.text,p.code,...(p.details||[]).flat()]),...t.questions.flat()].join(' '))
   return {rec,title,body}
 })
 function results(){
   const words=norm(query).split(' ')
   $('#results').innerHTML=index.filter(x=>words.every(w=>x.body.includes(w))).sort((a,b)=>Number(words.every(w=>b.title.includes(w)))-Number(words.every(w=>a.title.includes(w)))).map(x=>topicRow(x.rec,'?from=find')).join('')||'<p class="empty">Ничего не нашлось. Попробуй другое слово.</p>'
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
 const viaPlan=params.get('from')==='plan'
 renderTop(viaPlan?'plan':from?'find':history.state?.home?'':'s/'+s.id,viaPlan?'К парам':from?'Поиск':history.state?.home?'Предметы':s.title,
  planButton('schedule-topic',i('calendar'),'ico','Добавить задание к теме')+markButton())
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
 if(taskDialog().open)taskDialog().close()
 current=location.hash.slice(1)
 const [route,qs='']=current.split('?')
 if(pendingDoc&&!route.startsWith('t/')&&route!=='plan'){doc=pendingDoc;pendingDoc=null}
 const [type,id,sub]=route.split('/')
 const rec=listOf().find(x=>x.key===id+'/'+sub)
 const course=doc.subjects.find(x=>x.id===id)
 pageKey='';currentKey='';quiz=null
 if(type==='s'&&course)subject(course,new URLSearchParams(qs).get('from')==='plan')
 else if(type==='plan')planPage()
 else if(type==='t'&&rec)topic(rec,new URLSearchParams(qs))
 else if(type==='find')searchPage()
 else home()
 if(type!=='find')main.focus({preventScroll:true})
 const dest=pageKey&&restore?prefs.scroll[pageKey]||0:0
 if(!qs.includes('q='))scrollTo(0,dest)
 document.title=type==='plan'?'К парам · Pocket':type==='t'&&rec?rec.t.title+' · Pocket':course?course.title+' · Pocket':'Pocket'
}
function remember(){
 if(!pageKey)return
 prefs.scroll[pageKey]=Math.max(0,Math.round(scrollY))
 clearTimeout(scrollTimer);scrollTimer=setTimeout(save,180)
}
function exportState(){
 if(!save())return
 const tasks=taskList()
 if(!tasks){alert('Не удалось прочитать задания. Сохранение прервано.');return}
 const data={format:'pocket-progress-1',...prefs,tasks}
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='pocket-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),20000)
}
async function importState(file){
 if(!file)return
 try{
  if(file.size>9000000)throw Error()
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
  const tasks=x.tasks===undefined?null:checkTasks(x.tasks)
  if(confirm('Заменить заметки, закладки, прогресс'+(tasks?' и задания':'')+' на этом устройстве данными из копии?')){
    if(!doc||!stored)return
    const previous=localStorage.getItem(dbName)
    const raw=JSON.stringify(fresh)
    try{
      localStorage.setItem(dbName,raw)
      if(tasks)setTasks(tasks)
    }catch{
      if(previous===null)localStorage.removeItem(dbName)
      else if(localStorage.getItem(dbName)!==previous)localStorage.setItem(dbName,previous)
      alert('Не удалось восстановить данные. Проверь свободное место.')
      return
    }
    trackPrefs(raw);dialog.close();show();notify('Отметки восстановлены')
  }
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
 <p class="small">Задания, заметки, трудные вопросы и закладки хранятся в этом браузере. Сохрани их перед сменой устройства.</p>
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
   if(currentKey||current==='find'||current==='plan'||taskDialog().open){pendingDoc=found;notify('Библиотека обновлена. Новая версия откроется после выхода из темы.')}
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
 if(act==='tab'){prefs.tabs[current.split('/')[1].split('?')[0]]=arg;save();show()}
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
 if(act==='disconnect'&&!working&&confirm('Удалить с этого устройства библиотеку, ключ, все задания, расписание и отметки? Для входа понадобится код.')){
   await localWrite(null);clearTimeout(scrollTimer);stored=null;doc=null;pageKey=''
   localStorage.removeItem(tasksKey);localStorage.removeItem(weekKey);localStorage.removeItem(dbName);localStorage.setItem(dbName+'-logout',String(Date.now()));location.replace('./')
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
window.addEventListener('storage',e=>{
 if(!doc)return
 if(e.key===dbName+'-logout'){forget();return}
 if(e.key!==dbName||!e.newValue||!save())return
 if(!current)home()
 if(currentKey){
   const btn=$('[data-do="favorite"]')
   if(btn)btn.outerHTML=markButton()
   const note=$('#note')
   if(note&&note!==document.activeElement)note.value=prefs.notes[currentKey]||''
 }
})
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