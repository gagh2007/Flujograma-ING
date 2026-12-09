import { CAREERS, MINORS } from './data/index.js';
import { auth, db, authSDK, firestoreSDK, firebaseConfig, isFirebaseConfigured, initializeFirebase } from './firebase-config.js';
export function startApp() {
  'use strict';
  let career=CAREERS.sistemas ?? Object.values(CAREERS)[0], courses=career.courses, minors=MINORS;
  const $ = id => document.getElementById(id);
  const APPROVED='Ya vi la materia', ACTIVE='En curso', PENDING='No la he cursado';
  const statuses=[APPROVED,ACTIVE,PENDING], keys=['approved','active','pending'];
  const COURSE_CREDITS=3;
  const filters=[['all','Todas'],['available','Disponibles'],['active','En curso'],['approved','Aprobadas'],['pending','Pendientes']];
  let byCode=new Map(courses.map(c=>[c.code,c]));
  const storageKey='mi-ruta-unimet:v2:local', themeKey='mi-ruta-sistemas:v1:theme';
  const romanize=n=>{let result='';for(const [value,symbol] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(n>=value){result+=symbol;n-=value;}return result;};
  let roman=Array.from({length:Math.max(...courses.map(c=>c.trimester))},(_,i)=>romanize(i+1));
  const iconLink='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7 7.5l4 8m6-8-4 8M7.5 6h9"/></svg>';
  const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>';
  const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z"/></svg>';
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const initial=(plan=career)=>Object.fromEntries(plan.courses.map(c=>[c.code,{status:PENDING,grade:null,period:''}]));
  const checkIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>', chevron='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>', arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  let drawerCode=null,drawerReturn=null,popAnchor=null,popCode=null,modalAction=null,frame=0,drawKey='',lastStats=null,numberFrame=0;
  let state=initial(), electives={}, profile=null, sessionUser=null, sessionMode=null, stopSnapshot=null, cloudBaseline=null, sessionEpoch=0, authMode='login', signupInfo=null, remoteDeferred=null, cloudMeta=null, cloudError=false;
  const STARTUP_TIMEOUT = 8000, FIRESTORE_TIMEOUT = STARTUP_TIMEOUT;
  let startupTimer = null, slowTimer = null, bootGeneration = 0, stopAuth = null, startupStage = 'Arranque de la aplicación';
  let filter='all', tab='flow', panorama=false, relationMode=false, hovered=null, pinned=null, toastTimer;
  function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500);}
  function syncLabel(text,kind='ok'){$('save-state').dataset.sync=kind;$('save-state').innerHTML=`<span class="save-dot"></span> ${esc(text)}`;}
  const copy=x=>JSON.parse(JSON.stringify(x));
  const stable=x=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;
  const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
  function currentProfile(){
    const progress=profile.careersProgress[career.id]??={};
    for(const c of courses){const e=electives[c.code];if(c.isElectiveSlot&&e){e.type=e.mode==='minor'?'minor':'xs';e.completed=approved(c.code);e.credits=COURSE_CREDITS;}}
    Object.assign(progress,{courses:state,electives});return profile;
  }
  function save(){if(!profile)return false;currentProfile();if(sessionMode==='local'){try{localStorage.setItem(storageKey,JSON.stringify(profile));syncLabel('Guardado local');return true;}catch{syncLabel('Guardado local no disponible','offline');return false;}}if(sessionMode==='cloud'){writeCloud();return true;}return false;}
  function validateState(candidate){
    if(!candidate||typeof candidate!=='object'||Array.isArray(candidate))throw Error('Formato de respaldo inválido.');
    const expected=Object.keys(candidate);const allowed=new Set([...courses.map(c=>c.code),...(career.id==='sistemas'?['FGEEJ05','FPTAK03','FPTPI16']:[])]);
    if(!expected.length||!expected.every(code=>allowed.has(code)))throw Error('El respaldo contiene materias ajenas al plan activo.');
    return Object.fromEntries(expected.map(code=>{
      const x=candidate[code];
      if(!x||!statuses.includes(x.status)||!(x.grade===null||(typeof x.grade==='number'&&Number.isFinite(x.grade)&&x.grade>=0&&x.grade<=20))||!(x.period===null||typeof x.period==='string'))throw Error('Datos inválidos en '+code+'.');
      return [code,{status:x.status,grade:x.grade,period:x.period??''}];
    }));
  }
  function approved(code){return state[code]?.status===APPROVED;}
  const actual=c=>electives[c.code];
  const courseName=c=>actual(c)?.customName||c.name;
  const courseCode=c=>actual(c)?.courseCode||(actual(c)?'':c.code);
  const credit=()=>COURSE_CREDITS;
  const recommended=m=>(m.recommendedFor||m.relatedCareers||[]).includes(career.id);
  function stats(){const done=courses.filter(c=>approved(c.code));const active=courses.filter(c=>state[c.code].status===ACTIVE).length;return {done:done.length,active,pending:courses.length-done.length-active,credits:done.reduce((s,c)=>s+credit(c),0),bp:done.filter(c=>c.isBP).reduce((s,c)=>s+credit(c),0)};}
  function totalCredits(){return courses.reduce((s,c)=>s+credit(c),0);}
  function totalBP(){return courses.filter(c=>c.isBP).reduce((s,c)=>s+credit(c),0);}
  function enabled(c,s){if(c.prereqMode==='MANUAL')return false;const checks=c.prereqCodes.map(approved);if(c.minCredits)checks.push(s.credits>=c.minCredits);if(c.minBPCredits)checks.push(s.bp>=c.minBPCredits);return c.prereqMode==='ANY'?checks.some(Boolean):checks.every(Boolean);}
  function available(c,s){return state[c.code].status===PENDING&&enabled(c,s);}
  const stateKey=code=>keys[statuses.indexOf(state[code].status)];
  const shortState=code=>['Aprobada','En curso','Pendiente'][statuses.indexOf(state[code].status)];
  const tag=code=>`<span class="status-tag ${stateKey(code)}">${shortState(code)}</span>`;
  function renderDashboard(s){const k=[['Aprobadas',s.done,courses.length,'Materias completadas'],['En curso',s.active,null,'Inscritas actualmente'],['Pendientes',s.pending,null,`${courses.filter(c=>available(c,s)).length} disponibles`],['Créditos aprobados',s.credits,totalCredits(),'Total acumulado'],['Créditos BP',s.bp,totalBP(),'Bloque profesional básico']];
    const prev=lastStats;lastStats=k.map(x=>x[1]);cancelAnimationFrame(numberFrame);
    $('kpis').innerHTML=k.map(([label,val,max,cap],i)=>`<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value"><span class="metric-number">${prev&&!reduced()?prev[i]:val}</span>${max!==null?`<small> / ${max}</small>`:''}</div><div class="kpi-caption">${cap}</div></div>`).join('');
    if(prev&&!reduced()){const start=performance.now(),els=$('kpis').querySelectorAll('.metric-number');const tick=now=>{const f=1-Math.pow(1-Math.min(1,(now-start)/350),3);els.forEach((el,i)=>el.textContent=Math.round(prev[i]+(k[i][1]-prev[i])*f));if(f<1)numberFrame=requestAnimationFrame(tick);};numberFrame=requestAnimationFrame(tick);}
    const percent=s.done/courses.length*100;$('progress-number').textContent=percent.toFixed(1).replace('.',',')+'%';$('progress-fill').style.width=percent+'%';$('progress-track').setAttribute('aria-valuenow',percent.toFixed(1));$('progress-caption').textContent=`${s.done} de ${courses.length} materias aprobadas · ${s.pending+s.active} por completar`;
  }
  function renderFilters(){const s=stats(),counts={all:courses.length,available:courses.filter(c=>available(c,s)).length,active:s.active,approved:s.done,pending:s.pending};$('filters').innerHTML=filters.map(([key,label])=>`<button type="button" class="pill" data-filter="${key}" aria-pressed="${key===filter}">${label}<span class="pill-count">${counts[key]}</span></button>`).join('');$('jump').lastChild.textContent=s.active?'Ir a en curso':'Ir a disponibles';}
  function statusButton(code){return `<button type="button" class="course-status" data-status-code="${esc(code)}" aria-label="Cambiar estado de ${esc(courseName(byCode.get(code)))}" aria-haspopup="menu" aria-expanded="false"><span class="status-dot ${stateKey(code)}"></span>${esc(state[code].status)}${chevron}</button>`;}
  function matches(c,s){const query=norm($('search').value);return (!query||norm(courseName(c)+' '+courseCode(c)+' '+c.code).includes(query))&&(filter==='all'||(filter==='available'?available(c,s):stateKey(c.code)===filter));}
  function card(c,s){const a=available(c,s), manual=c.prereqMode==='MANUAL';return `<article class="course${a?' available':''}" data-code="${c.code}" data-state="${stateKey(c.code)}" tabindex="0" aria-label="Detalles de ${esc(courseName(c))}"><div class="course-top"><span class="code">${esc(courseCode(c)||c.code)}</span><button class="relation-btn" type="button" aria-label="Explorar prelaciones de ${esc(c.name)}" title="Explorar prelaciones" aria-pressed="false">${iconLink}</button></div><h3 class="course-name">${esc(courseName(c))}</h3>${c.isElectiveSlot?`<span class="elective-badge${actual(c)?'':' unset'}">${esc(actual(c)?(minors.find(m=>m.id===actual(c).minorId)?.name||(actual(c).mode==='minor'?'Minor anterior · revisar':'Electiva libre / XS')):'Elegir electiva')}</span>`:''}<div class="course-meta"><span class="credits">${credit(c)} cr</span>${c.isBP?'<span class="bp-tag" title="Crédito BP">BP</span>':''}${a?'<span class="availability">DISPONIBLE</span>':manual?'<span class="manual-tag">Revisión manual</span>':''}</div><p class="prereq" title="${esc(c.prereqLabel||'Sin prelación')}">${c.prereqLabel?`Req: ${esc(c.prereqLabel)}`:'Sin prelación'}</p>${statusButton(c.code)}</article>`;}
  function renderBoard(s){const visible=courses.filter(c=>matches(c,s));const set=new Set(visible.map(c=>c.code));$('result-count').textContent=`${visible.length} / ${courses.length} materias`;
    $('board').style.setProperty('--term-count',roman.length);$('board').innerHTML=roman.map((r,i)=>{const term=courses.filter(c=>c.trimester===i+1);const count=term.filter(c=>approved(c.code)).length;return `<section class="term" style="--i:${i};--term-size:${term.length}" aria-label="Trimestre ${r}"><div class="term-head"><div class="term-top"><h3><span>${String(i+1).padStart(2,'0')} ·</span> Trimestre ${r}</h3><span class="term-count">${count}/${term.length}${count===term.length?checkIcon:''}</span></div><div class="mini-track"><div style="width:${term.length?count/term.length*100:0}%"></div></div></div>${term.map(c=>set.has(c.code)?card(c,s):'<div class="course-placeholder" aria-hidden="true">—</div>').join('')}</section>`;}).join('');
    if(pinned&&!set.has(pinned))pinned=null;hovered=null;paintRelations();
  }
  function paintRelations(){const code=relationMode?(pinned||hovered):null;const c=byCode.get(code);const req=new Set(c?.prereqCodes||[]);const dependents=new Set(c?courses.filter(x=>x.prereqCodes.includes(code)).map(x=>x.code):[]);
    for(const card of $('board').querySelectorAll('.course')){const k=card.dataset.code;card.classList.toggle('focused',k===code);card.classList.toggle('requirement',req.has(k));card.classList.toggle('dependent',dependents.has(k));card.classList.remove('dim');card.querySelector('.relation-btn').setAttribute('aria-pressed',String(relationMode&&k===pinned));}
    $('relation-help').innerHTML=c?`<strong>${esc(courseName(c))}</strong> · <span class="req-text">${req.size} requisito(s) directo(s)</span> · <span class="next-text">${dependents.size} materia(s) vinculada(s)</span>${c.prereqLabel?' · '+esc(c.prereqLabel):''}${c.prereqMode==='MANUAL'?' · Confirmación manual':''}${pinned?' · Toca de nuevo o pulsa Esc para salir':''}`:relationMode?`${iconLink} Explora las prelaciones pasando el cursor o tocando el icono de conexión.`:`${iconLink} Modo normal · Activa Prelaciones para ver las conexiones entre materias.`;if(!relationMode){$('connections').replaceChildren();drawKey='';}scheduleLines();
  }
  function scheduleLines(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;drawLines();});}
  function drawLines(){const svg=$('connections'),board=$('board'),code=relationMode?(pinned||hovered):null,c=byCode.get(code);const rect=board.getBoundingClientRect();svg.setAttribute('width',board.scrollWidth);svg.setAttribute('height',board.scrollHeight);svg.setAttribute('viewBox',`0 0 ${board.scrollWidth} ${board.scrollHeight}`);const cards=new Map([...board.querySelectorAll('.course')].map(el=>[el.dataset.code,el]));if(!c||!cards.has(code)||tab!=='flow'){svg.replaceChildren();drawKey='';return;}const newKey=code!==drawKey;drawKey=code;const edges=[...c.prereqCodes.map(k=>[k,code,'req']),...courses.filter(x=>x.prereqCodes.includes(code)).map(x=>[code,x.code,'next'])].filter(([a,b])=>cards.has(a)&&cards.has(b));const existing=new Map([...svg.children].map(el=>[el.dataset.edge,el]));const keep=new Set();for(const [a,b,kind] of edges){const id=a+'-'+b;keep.add(id);const ra=cards.get(a).getBoundingClientRect(),rb=cards.get(b).getBoundingClientRect();const right=rb.left>=ra.right;let x1=(right?ra.right:ra.left)-rect.left,x2=(right?rb.left:rb.right)-rect.left,y1=ra.top+ra.height/2-rect.top,y2=rb.top+rb.height/2-rect.top;let d;if(Math.abs(ra.left-rb.left)<10){x1=ra.right-rect.left;x2=rb.right-rect.left;d=`M ${x1} ${y1} C ${x1+24} ${y1}, ${x2+24} ${y2}, ${x2} ${y2}`;}else{const bend=Math.max(15,Math.abs(x2-x1)*.44)*(right?1:-1);d=`M ${x1} ${y1} C ${x1+bend} ${y1}, ${x2-bend} ${y2}, ${x2} ${y2}`;}let path=existing.get(id);if(!path){path=document.createElementNS('http://www.w3.org/2000/svg','path');path.dataset.edge=id;path.setAttribute('pathLength','1');svg.append(path);}path.setAttribute('class','connection '+kind+(newKey?' draw':path.classList.contains('draw')?' draw':''));path.setAttribute('d',d);}for(const [id,el] of existing)if(!keep.has(id))el.remove();}
  // Los grupos de alternativas oficiales cuentan como un solo requisito (o N de M).
  const minorProgress=()=>profile.careersProgress[career.id].minorProgress??={};
  // La lista es autoritativa incluso cuando está vacía; el campo anterior solo sirve como respaldo/migración.
  function normalizeSelectedMinorIds(progress){
    const ids=Array.isArray(progress.selectedMinorIds)?progress.selectedMinorIds:[progress.selectedMinorId];
    return [...new Set(ids.filter(id=>typeof id==='string'&&id.trim()))];
  }
  const selectedMinorIds=()=>normalizeSelectedMinorIds(profile.careersProgress[career.id]);
  function minorMatch(m,mc){
    const code=canonicalCode(mc.code);
    return courses.filter(c=>!c.isElectiveSlot?canonicalCode(c.code)===code:canonicalCode(actual(c)?.courseCode)===code)
      .sort((a,b)=>Number(!b.isElectiveSlot)-Number(!a.isElectiveSlot)||Number(approved(b.code))-Number(approved(a.code)))[0];
  }
  // Identidad estable: no depende del orden del catálogo ni del filtro visible.
  const groupKey=g=>[...g.codes].sort().join('+');
  const choiceMap=()=>profile.careersProgress[career.id].minorChoices??={};
  function minorFacts(m){
    const requirements=m.requirements||m.courses.map(mc=>({count:1,codes:[mc.code]}));
    const info=new Map(m.courses.map(mc=>{const c=minorMatch(m,mc);return [mc.code,{mc,c,done:c?approved(c.code):minorProgress()[mc.code]===true,inPlan:!!c&&!c.isElectiveSlot}];}));
    let done=0,inPlan=0,outsidePlan=0,extra=0,remainingCount=0;
    const groups=requirements.map(g=>{
      const key=groupKey(g), entries=g.codes.map(code=>info.get(code)).filter(Boolean);
      // Las opciones obligatorias tienen prioridad. Si hay varias, priorizar las aprobadas.
      const locked=entries.filter(e=>e.inPlan).sort((a,b)=>Number(b.done)-Number(a.done)).slice(0,g.count);
      const options=entries.filter(e=>!e.inPlan);
      const need=Math.max(0,g.count-locked.length);
      let choices=[];
      if(g.codes.length===1){if(!locked.length)choices=entries.map(e=>e.mc.code);}
      else {
        const stored=choiceMap()[m.id]?.[key];
        // Los registros anteriores no se borran. Si no hay elección explícita, recuperar
        // primero las aprobadas y luego las ya asignadas a una electiva, sin duplicar.
        const fallback=options.filter(e=>e.done||e.c).sort((a,b)=>Number(b.done)-Number(a.done)||Number(!!b.c)-Number(!!a.c)).map(e=>e.mc.code);
        const used=new Set();
        for(let i=0;i<need;i++){
          const code=Array.isArray(stored)&&i<stored.length?stored[i]:fallback.find(x=>!used.has(x));
          const valid=options.some(e=>e.mc.code===code)&&!used.has(code)?code:null;
          choices.push(valid);if(valid)used.add(valid);
        }
      }
      const selected=[...locked,...choices.map(code=>info.get(code)).filter(Boolean)];
      const covered=selected.filter(e=>e.done).length, remaining=g.count-covered;
      done+=covered;inPlan+=locked.length;remainingCount+=remaining;
      outsidePlan+=Math.max(0,remaining-locked.filter(e=>!e.done).length);
      extra+=Math.max(0,remaining-selected.filter(e=>!e.done&&e.c).length);
      return {...g,key,locked,options,choices};
    });
    const openSlots=courses.filter(c=>c.isElectiveSlot&&!actual(c)&&!approved(c.code)).length;
    return {done,inPlan,outsidePlan,outsidePlanUC:outsidePlan*COURSE_CREDITS,extra,extraUC:extra*COURSE_CREDITS,remainingUC:remainingCount*COURSE_CREDITS,openSlots,beyond:Math.max(0,extra-openSlots),info,groups};
  }
  function minorCount(m){return minorFacts(m).done;}
  function minorPrereq(mc){const map=mc.prerequisitesByCareer||{},own=map[career.id];if(own)return own.prereqLabel||'Sin prelación indicada en el flujograma';const entries=Object.entries(map);if(!entries.length)return 'Prelación por confirmar en Sirius';return entries.map(([id,r])=>`${CAREERS[id]?.name||id}: ${r.prereqLabel||'sin prelación indicada'}`).join(' · ');}
  function minorCourseRow(entry){
    const {mc,c,done}=entry;
    const body=`<strong>${esc(mc.name)}</strong><small>${esc(mc.code)} · ${COURSE_CREDITS} UC</small><small>${esc(minorPrereq(mc))}</small>`;
    return `<li>${c?`<button class="minor-link" data-open-code="${esc(c.code)}">${body}</button>${tag(c.code)}`:`<span class="minor-link">${body}</span><label class="minor-manual"><input type="checkbox" data-minor-course="${esc(mc.code)}" ${done?'checked':''}>Vista</label>`}</li>`;
  }
  function minorGroupRows(m,g,f){
    const rows=g.locked.map(minorCourseRow).join('');
    if(g.codes.length===1)return rows+g.choices.map(code=>minorCourseRow(f.info.get(code))).join('');
    // Si el plan cubre el requisito no mostramos alternativas ajenas a la carrera.
    if(!g.choices.length)return rows;
    return rows+g.choices.map((code,i)=>{
      const options=g.options.filter(e=>e.mc.code===code||!g.choices.includes(e.mc.code));
      const label=g.count===1?'Elige una materia equivalente':`Elige materia adicional ${i+1} de ${g.choices.length}`;
      return `<li class="minor-choice-row"><label><span>${label} · ${COURSE_CREDITS} UC</span><select data-minor-choice="${esc(m.id)}" data-group="${esc(g.key)}" data-slot="${i}" aria-label="${esc(m.name+' — '+label)}"><option value="">Selecciona una materia</option>${options.map(e=>`<option value="${esc(e.mc.code)}" ${e.mc.code===code?'selected':''}>${esc(e.mc.name)} · ${esc(e.mc.code)}</option>`).join('')}</select></label></li>${code?minorCourseRow(f.info.get(code)):''}`;
    }).join('');
  }
  function minorCard(m,i){const f=minorFacts(m),left=m.requiredCount-f.done,pct=Math.round(f.done/m.requiredCount*100),selected=selectedMinorIds().includes(m.id);
    return `<article class="minor-card" data-minor="${esc(m.id)}" style="--i:${i}"><span class="minor-index">MINOR / ${String(minors.indexOf(m)+1).padStart(2,'0')}</span><h3>${esc(m.name)}</h3><p class="minor-description">${esc(m.faculty)} · ${recommended(m)?'Recomendación orientativa':'Explora otras rutas'}</p><div class="minor-stat"><div><strong>${left===0?'Requisitos registrados':'En seguimiento'}</strong><p class="mono">${f.done}/${m.requiredCount} materias · ${f.done*COURSE_CREDITS}/${m.requiredCount*COURSE_CREDITS} UC</p></div><div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle class="ring-base" cx="40" cy="40" r="32"/><circle class="ring-progress" cx="40" cy="40" r="32" pathLength="100" style="stroke-dashoffset:${100-pct}"/></svg><span class="ring-number">${pct}%</span></div></div><div class="minor-metrics"><span>Ya cubiertas <strong>${f.done}</strong></span><span>En tu pensum <strong>${f.inPlan}</strong></span><span>Por aprobar <strong>${left} · ${f.remainingUC} UC</strong></span><span>Extra fuera del plan obligatorio <strong>${f.outsidePlan} · ${f.outsidePlanUC} UC</strong></span></div><p class="minor-advice">${f.extra} materia(s) aún sin asignar · ${f.openSlots} electiva(s) libres · ${f.beyond} podrían exceder tus ranuras. Estimación: no incluye requisitos previos adicionales ni autorizaciones.</p><div class="minor-actions"><button class="button" type="button" data-select-minor="${esc(m.id)}" aria-pressed="${selected}">${selected?'Mi minor · quitar':'Quiero sacar este minor'}</button><a class="text-btn" href="${esc(m.source)}" target="_blank" rel="noopener noreferrer">Fuente oficial</a></div>${m.note?`<p class="minor-advice">${esc(m.note)}</p>`:''}<ul class="minor-list">${f.groups.map(g=>minorGroupRows(m,g,f)).join('')}</ul></article>`;}
  function renderMinors(){if(!profile)return;const mode=$('minor-filter').value,q=norm($('minor-search').value);const all=minors.filter(m=>!q||norm(m.name+' '+m.faculty+' '+m.courses.map(c=>c.name+' '+c.code).join(' ')).includes(q));const ranked=all.slice().sort((a,b)=>{const x=minorFacts(a),y=minorFacts(b);return x.outsidePlan-y.outsidePlan||x.outsidePlanUC-y.outsidePlanUC||x.extra-y.extra||(a.requiredCount-x.done)-(b.requiredCount-y.done)||a.name.localeCompare(b.name);});
    let sections;
    if(mode==='recommended')sections=[['Recomendados para tu carrera',ranked.filter(recommended)],['Minors con pocas materias extra',ranked.filter(m=>!recommended(m)&&minorFacts(m).outsidePlan<=2)]];
    else if(mode==='suggested')sections=[['Minors con pocas materias extra',ranked.filter(m=>minorFacts(m).outsidePlan<=2)],['Otras rutas · ordenadas por esfuerzo extra',ranked.filter(m=>minorFacts(m).outsidePlan>2)]];
    else if(mode==='progress')sections=[['En seguimiento',ranked.filter(m=>minorCount(m)>0||selectedMinorIds().includes(m.id))]];
    else sections=[['Todos los Minors',ranked]];
    const selected=new Set(selectedMinorIds());
    const myMinors=minors.filter(m=>selected.has(m.id));
    // La sección personal permanece visible independientemente del filtro/búsqueda.
    sections=[['Mis minors seleccionados',myMinors],...sections.map(([title,list])=>[title,list.filter(m=>!selected.has(m.id))])];
    const shown=sections.flatMap(x=>x[1]);$('minor-grid').innerHTML=sections.map(([title,list],i)=>`<h3 class="minor-section-title">${title}${i===0?' · '+list.length:''}</h3>${list.map(minorCard).join('')||`<p class="subtitle">${i===0?'Marca «Quiero sacar este minor» en las tarjetas para seguir uno o varios a la vez.':'No hay Minors adicionales en este grupo.'}</p>`}`).join('');$('minor-summary').textContent=`${shown.filter(m=>minorCount(m)>=m.requiredCount).length} / ${shown.length} registrados`;
  }
  function renderNoteKPIs(){const graded=courses.filter(c=>state[c.code].grade!==null);const credits=graded.reduce((a,c)=>a+credit(c),0);const avg=credits?graded.reduce((a,c)=>a+state[c.code].grade*credit(c),0)/credits:null;const noGrade=courses.filter(c=>approved(c.code)&&state[c.code].grade===null).length;$('note-kpis').innerHTML=[['Índice ponderado /20',avg===null?'—':avg.toFixed(2).replace('.',',')],['Notas registradas',graded.length],['Aprobadas sin nota',noGrade]].map(([label,val])=>`<div class="note-kpi"><span>${label}</span><div class="note-number">${val}</div></div>`).join('');}
  function renderNotes(){const st=$('note-status').value,t=$('note-term').value;const shown=courses.filter(c=>(st==='all'||state[c.code].status===st)&&(t==='all'||c.trimester===Number(t)));$('note-body').innerHTML=shown.map(c=>`<tr data-code="${c.code}"><td>${esc(courseName(c))}<small>${esc(courseCode(c)||c.code)}</small></td><td class="mono">${roman[c.trimester-1]}</td><td class="mono">${credit(c)}</td><td>${tag(c.code)}</td><td><input type="number" min="0" max="20" step="any" inputmode="decimal" data-field="grade" aria-label="Nota de ${esc(courseName(c))}" value="${esc(state[c.code].grade)}" placeholder="—"></td><td><input type="text" data-field="period" aria-label="Período de ${esc(courseName(c))}" value="${esc(state[c.code].period)}" placeholder="2627-2"></td></tr>`).join('')||'<tr><td colspan="6" class="empty">No hay materias con estos filtros.</td></tr>';renderNoteKPIs();}
  function renderAll(){closePopover();const s=stats();renderDashboard(s);renderFilters();renderBoard(s);renderMinors();renderNotes();if(drawerCode)renderDrawer();}
  function switchTab(next){tab=next;for(const b of document.querySelectorAll('[data-tab]')){const active=b.dataset.tab===next;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;$(b.dataset.tab+'-panel').hidden=!active;}hovered=null;pinned=null;closePopover();paintRelations();moveIndicator();const panel=$(next+'-panel');panel.classList.remove('view-enter','stagger');void panel.offsetWidth;panel.classList.add('view-enter','stagger');}
  function moveIndicator(){const b=$('tab-'+tab),indicator=$('tab-indicator');indicator.style.width=b.offsetWidth+'px';indicator.style.transform=`translateX(${b.offsetLeft}px)`;}
  function setTheme(dark){document.documentElement.dataset.theme=dark?'dark':'light';$('theme').innerHTML=dark?sun:moon;$('theme').setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');}
  try{setTheme(localStorage.getItem(themeKey)==='dark');}catch(e){setTheme(false);}
  $('minor-filter').addEventListener('change',renderMinors);
  $('minor-search').addEventListener('input',renderMinors);
  $('minor-grid').addEventListener('click',e=>{const b=e.target.closest('[data-select-minor]');if(!b||!profile)return;const id=b.dataset.selectMinor,progress=profile.careersProgress[career.id],ids=selectedMinorIds();progress.selectedMinorIds=ids.includes(id)?ids.filter(x=>x!==id):[...ids,id];progress.selectedMinorId=progress.selectedMinorIds[0]??null;save();renderMinors();[...$('minor-grid').querySelectorAll('[data-select-minor]')].find(el=>el.dataset.selectMinor===id)?.focus({preventScroll:true});});
  $('minor-grid').addEventListener('change',e=>{
    if(!profile)return;
    const selector=e.target.closest('[data-minor-choice]');
    if(selector){
      const m=minors.find(x=>x.id===selector.dataset.minorChoice),key=selector.dataset.group,i=Number(selector.dataset.slot);
      const g=m&&minorFacts(m).groups.find(x=>x.key===key);
      if(!g||!Number.isInteger(i)||i<0||i>=g.choices.length)return;
      const code=selector.value||null;
      if(code&&(!g.options.some(x=>x.mc.code===code)||g.choices.some((x,j)=>j!==i&&x===code)))return;
      const next=g.choices.slice();next[i]=code;
      (choiceMap()[m.id]??={})[key]=next;
      save();renderMinors();
      [...$('minor-grid').querySelectorAll('[data-minor-choice]')].find(el=>el.dataset.minorChoice===m.id&&el.dataset.group===key&&Number(el.dataset.slot)===i)?.focus({preventScroll:true});
      return;
    }
    const input=e.target.closest('[data-minor-course]');if(!input)return;
    const code=input.dataset.minorCourse;
    if(courses.some(c=>!c.isElectiveSlot?canonicalCode(c.code)===canonicalCode(code):canonicalCode(actual(c)?.courseCode)===canonicalCode(code)))return;
    minorProgress()[code]=input.checked;save();renderMinors();
  });
  for(const b of document.querySelectorAll('[data-tab]')){b.addEventListener('click',()=>switchTab(b.dataset.tab));b.addEventListener('keydown',e=>{const tabs=['flow','minors','notes'];let i=tabs.indexOf(b.dataset.tab);if(e.key==='ArrowRight')i=(i+1)%3;else if(e.key==='ArrowLeft')i=(i+2)%3;else if(e.key==='Home')i=0;else if(e.key==='End')i=2;else return;e.preventDefault();switchTab(tabs[i]);$('tab-'+tabs[i]).focus();});}
  document.querySelector('.brand').addEventListener('click',e=>{e.preventDefault();switchTab('flow');window.scrollTo({top:0,behavior:reduced()?'instant':'smooth'});});
  $('theme').addEventListener('click',()=>{setTheme(document.documentElement.dataset.theme!=='dark');if(profile){profile.theme=document.documentElement.dataset.theme;save();}});
  function closePopover(restore=false){if(popAnchor){popAnchor.setAttribute('aria-expanded','false');if(restore&&popAnchor.isConnected)popAnchor.focus();}popAnchor=null;popCode=null;$('status-popover').hidden=true;}
  function positionPopover(){if(!popAnchor||!popAnchor.isConnected)return closePopover();const el=$('status-popover'),r=popAnchor.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';el.style.top=Math.max(8,Math.min(r.bottom+h+8<=innerHeight?r.bottom+5:r.top-h-5,innerHeight-h-8))+'px';}
  function openPopover(anchor){if(popAnchor===anchor){closePopover(true);return;}closePopover();popAnchor=anchor;popCode=anchor.dataset.statusCode;anchor.setAttribute('aria-expanded','true');const el=$('status-popover');el.innerHTML=statuses.map((st,i)=>`<button class="status-option" type="button" role="menuitemradio" aria-checked="${state[popCode].status===st}" data-choice="${i}"><span class="status-dot ${keys[i]}"></span>${st}${state[popCode].status===st?checkIcon:''}</button>`).join('');el.hidden=false;positionPopover();el.querySelector('[aria-checked=true]').focus({preventScroll:true});}
  function changeStatus(code,status){if(!byCode.has(code)||!statuses.includes(status)||state[code].status===status)return;if(byCode.get(code).isElectiveSlot&&!electives[code]&&status!==PENDING){openDrawer(code);toast('Primero elige una electiva.');return;}const c=byCode.get(code),term=courses.filter(x=>x.trimester===c.trimester),wasTerm=term.every(x=>approved(x.code)),wasMinors=minors.map(m=>minorCount(m)>=m.requiredCount);state[code].status=status;const saved=save();renderAll();const card=$('board').querySelector(`[data-code="${code}"]`);if(card)card.classList.add('pulse');let milestones=[];if(!wasTerm&&term.every(x=>approved(x.code))){milestones.push('Trimestre '+roman[c.trimester-1]+' completado');$('board').children[c.trimester-1].querySelector('.term-count').classList.add('pulse');}minors.forEach((m,i)=>{if(!wasMinors[i]&&minorCount(m)>=m.requiredCount){milestones.push('Requisitos registrados: '+m.name);$('minor-grid').querySelector(`[data-minor="${m.id}"] .ring`)?.classList.add('pulse');}});toast((milestones.length?milestones.join(' · '):'Estado actualizado')+(saved?'.':' · No se pudo guardar localmente.'));if(drawerCode)$('drawer-content').querySelector('.course-status')?.focus({preventScroll:true});else card?.querySelector('.course-status')?.focus({preventScroll:true});}
  function relationList(codes){return codes.length?codes.map(code=>{const c=byCode.get(code);return `<button type="button" class="drawer-link" data-open-code="${code}"><span>${esc(courseName(c))}<small>${code} · ${shortState(code)}</small></span>${arrow}</button>`;}).join(''):'<p>Ninguna materia vinculada directamente.</p>';}
  function renderDrawer(){const c=byCode.get(drawerCode);if(!c)return;const s=stats(),requirements=c.prereqCodes,dependents=courses.filter(x=>x.prereqCodes.includes(c.code)).map(x=>x.code);$('drawer-content').innerHTML=`<p class="eyebrow mono">${c.code} / TRIMESTRE ${roman[c.trimester-1]}</p><h2 id="drawer-title">${esc(courseName(c))}</h2><div class="drawer-details"><span>${credit(c)} créditos</span>${c.isBP?'<span>Crédito BP</span>':''}${available(c,s)?'<span class="availability">DISPONIBLE</span>':''}</div>${statusButton(c.code)}${c.isElectiveSlot?electiveEditor(c):''}<section class="drawer-section"><h3>Requisitos · ${c.prereqMode}</h3><p>${esc(c.prereqLabel||'Sin prelación')}</p>${c.minCredits?`<p>Créditos aprobados: ${s.credits}/${c.minCredits}</p>`:''}${c.minBPCredits?`<p>Créditos BP: ${s.bp}/${c.minBPCredits}</p>`:''}${c.prereqMode==='MANUAL'?'<p>Requiere confirmación académica.</p>':''}${relationList(requirements)}</section><section class="drawer-section"><h3>Materias que desbloquea · ${dependents.length}</h3>${relationList(dependents)}</section><section class="drawer-section"><h3>Registro académico</h3><div class="drawer-fields"><label>Nota /20<input type="number" min="0" max="20" step="any" inputmode="decimal" data-field="grade" value="${esc(state[c.code].grade)}" placeholder="—"></label><label>Período<input data-field="period" value="${esc(state[c.code].period)}" placeholder="2627-2"></label></div></section>`;}
  function openDrawer(code){if(!byCode.has(code))return;closePopover();if(!drawerCode)drawerReturn=document.activeElement;drawerCode=code;renderDrawer();$('drawer-scrim').hidden=false;$('drawer').inert=false;$('drawer').classList.add('open');$('drawer-content').scrollTop=0;$('drawer-close').focus();document.body.style.overflow='hidden';}
  function closeDrawer(){closePopover();drawerCode=null;$('drawer').classList.remove('open');$('drawer').inert=true;$('drawer-scrim').hidden=true;document.body.style.overflow='';if(drawerReturn?.isConnected)drawerReturn.focus({preventScroll:true});drawerReturn=null;}
  function editField(input,code){if(!code||!input.matches('input[data-field]'))return;if(byCode.get(code)?.isElectiveSlot&&!electives[code]){input.value='';toast('Primero elige una electiva.');return;}if(input.dataset.field==='grade'){const grade=input.value===''?null:input.valueAsNumber;if(input.validity.badInput||(grade!==null&&(!Number.isFinite(grade)||grade<0||grade>20))){input.setCustomValidity('La nota debe estar entre 0 y 20.');input.setAttribute('aria-invalid','true');return;}input.setCustomValidity('');input.removeAttribute('aria-invalid');state[code].grade=grade;}else state[code].period=input.value;save();renderNoteKPIs();const other=drawerCode===code&&input.closest('tr')?$('drawer-content').querySelector(`[data-field="${input.dataset.field}"]`):input.closest('#drawer')?$('note-body').querySelector(`[data-code="${code}"] [data-field="${input.dataset.field}"]`):null;if(other)other.value=input.value;}
  function finishField(input,code){if(!code||!input.matches('input[data-field]'))return;if(!input.validity.valid){input.value=state[code][input.dataset.field]??'';input.setCustomValidity('');input.removeAttribute('aria-invalid');toast('La nota debe estar entre 0 y 20.');}else toast(input.dataset.field==='grade'?'Nota guardada.':'Período guardado.');}
  function searchUpdate(){closePopover();$('clear-search').hidden=!$('search').value;renderBoard(stats());}
  $('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;closePopover();filter=b.dataset.filter;renderFilters();renderBoard(stats());});
  $('search').addEventListener('input',searchUpdate);$('clear-search').addEventListener('click',()=>{$('search').value='';searchUpdate();$('search').focus();});
  $('jump').addEventListener('click',()=>{const s=stats();filter=s.active?'active':'available';$('search').value='';renderFilters();searchUpdate();const first=$('board').querySelector('.course');if(first)$('board-scroll').scrollTo({left:Math.max(0,first.closest('.term').offsetLeft-2),behavior:reduced()?'instant':'smooth'});else toast('No hay materias para mostrar.');});
  $('panorama').addEventListener('click',()=>{closePopover();panorama=!panorama;$('board').classList.toggle('panorama',panorama);$('panorama').setAttribute('aria-pressed',String(panorama));$('panorama').querySelector('span').textContent=panorama?'Normal':'Panorámica';scheduleLines();});
  $('relation-mode').addEventListener('click',()=>{relationMode=!relationMode;hovered=null;pinned=null;$('relation-mode').setAttribute('aria-pressed',String(relationMode));$('board').classList.toggle('relations-on',relationMode);paintRelations();});
  $('board').addEventListener('pointerover',e=>{if(!relationMode||e.pointerType==='touch'||pinned||popAnchor)return;const card=e.target.closest('.course');if(card&&card.dataset.code!==hovered){hovered=card.dataset.code;paintRelations();}});
  $('board').addEventListener('pointerout',e=>{if(!relationMode||e.pointerType==='touch'||pinned||popAnchor)return;const card=e.target.closest('.course');if(card&&!card.contains(e.relatedTarget)){hovered=null;paintRelations();}});
  $('board').addEventListener('click',e=>{const card=e.target.closest('.course');if(!card)return;const code=card.dataset.code;if(e.target.closest('.course-status'))return;if(e.target.closest('.relation-btn')){if(!relationMode)return;pinned=pinned===code?null:code;hovered=null;paintRelations();return;}openDrawer(code);});
  $('board').addEventListener('keydown',e=>{if(e.target.matches('.course')&&['Enter',' '].includes(e.key)){e.preventDefault();openDrawer(e.target.dataset.code);}});
  document.addEventListener('click',e=>{const status=e.target.closest('[data-status-code]'),choice=e.target.closest('[data-choice]'),link=e.target.closest('[data-open-code]');if(status){openPopover(status);return;}if(choice&&popCode){const code=popCode;closePopover();changeStatus(code,statuses[Number(choice.dataset.choice)]);return;}if(link){openDrawer(link.dataset.openCode);return;}if(popAnchor&&!e.target.closest('#status-popover'))closePopover();if(!pinned&&!e.target.closest('.course')){hovered=null;paintRelations();}});
  $('status-popover').addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;e.preventDefault();const opts=[...$('status-popover').querySelectorAll('button')],i=opts.indexOf(document.activeElement);opts[e.key==='Home'?0:e.key==='End'?opts.length-1:(i+(e.key==='ArrowDown'?1:opts.length-1))%opts.length].focus();});
  $('drawer-close').addEventListener('click',closeDrawer);$('drawer-scrim').addEventListener('click',closeDrawer);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('modal').open){$('modal').close();return;}if(popAnchor){closePopover(true);return;}if(drawerCode){closeDrawer();return;}pinned=null;hovered=null;paintRelations();}if(e.key==='Tab'&&drawerCode&&!$('modal').open){const nodes=[...$('drawer').querySelectorAll('button,input,select'),...(!$('status-popover').hidden?[...$('status-popover').querySelectorAll('button')]:[])];const i=nodes.indexOf(document.activeElement);if((!e.shiftKey&&i===nodes.length-1)||(e.shiftKey&&i===0)){e.preventDefault();nodes[e.shiftKey?nodes.length-1:0].focus();}}if(e.key==='/'&&!drawerCode&&!$('modal').open&&!e.target.matches('input,textarea,select,[contenteditable]')){e.preventDefault();if(tab!=='flow')switchTab('flow');$('search').focus();}});
  $('note-status').addEventListener('change',renderNotes);$('note-term').addEventListener('change',renderNotes);
  $('note-body').addEventListener('input',e=>editField(e.target,e.target.closest('tr')?.dataset.code));$('note-body').addEventListener('change',e=>finishField(e.target,e.target.closest('tr')?.dataset.code));
  $('drawer-content').addEventListener('input',e=>editField(e.target,drawerCode));$('drawer-content').addEventListener('change',e=>finishField(e.target,drawerCode));
  $('board-scroll').addEventListener('scroll',()=>{scheduleLines();if(popAnchor)closePopover();},{passive:true});window.addEventListener('resize',()=>{moveIndicator();scheduleLines();positionPopover();});if(typeof ResizeObserver==='function')new ResizeObserver(scheduleLines).observe($('board'));$('board').addEventListener('transitionend',scheduleLines);
  function askModal(title,message,action){closePopover();modalAction=action;$('modal-title').textContent=title;$('modal-message').textContent=message;$('modal').showModal();$('modal-cancel').focus();}
  $('modal-cancel').addEventListener('click',()=>$('modal').close());$('modal-accept').addEventListener('click',()=>{const action=modalAction;$('modal').close();action?.();});$('modal').addEventListener('close',()=>{modalAction=null;});
  // Electivas: se guarda la identidad elegida por separado de la ranura curricular.
  const canonicalCode=x=>String(x||'').trim().toUpperCase();
  function duplicate(code,slot){const key=canonicalCode(code);return key?courses.find(c=>c.code!==slot&&(!c.isElectiveSlot?canonicalCode(c.code)===key:canonicalCode(actual(c)?.courseCode)===key)):null;}
  function minorOptions(){return [true,false].map(flag=>`<optgroup label="${flag?'Recomendados para tu carrera':'Otros Minors disponibles'}">${minors.filter(m=>recommended(m)===flag).map(m=>`<option value="${esc(m.id)}">${esc(m.name)}${m.isExample?' (ejemplo)':''}</option>`).join('')}</optgroup>`).join('');}
  function electiveEditor(c){const e=actual(c),mode=e?.mode==='minor'&&minors.some(m=>m.id===e.minorId&&m.courses.some(mc=>mc.code===e.courseCode))?'minor':'free';return `<section class="drawer-section elective-editor"><h3>Configurar electiva · ${esc(c.electiveType)}</h3>${e?.mode==='minor'&&mode==='free'?'<p>Asignación de un catálogo anterior. Se conserva hasta que decidas reclasificarla como XS o elegir un Minor actual.</p>':''}<div class="access-tabs" id="elective-tabs" data-mode="${mode==='minor'?'register':'login'}"><span class="access-indicator"></span><button type="button" data-elective-mode="free" aria-pressed="${mode==='free'}">Electiva libre / XS</button><button type="button" data-elective-mode="minor" aria-pressed="${mode==='minor'}">Electiva de un Minor</button></div><div id="elective-free" ${mode==='minor'?'hidden':''}><label>Nombre de la materia<input id="elective-name" maxlength="160" value="${esc(e?.customName||'')}" placeholder="Ej. Fotografía"></label><label>Código (opcional)<input id="elective-code" maxlength="40" value="${esc(e?.courseCode||'')}"></label><p class="subtitle">Créditos: <strong>${COURSE_CREDITS} UC</strong> (fijos)</p></div><div id="elective-minor" ${mode==='free'?'hidden':''}><label>Minor<select id="elective-minor-id"><option value="">Selecciona un Minor</option>${minorOptions()}</select></label><label>Materia<select id="elective-course-id"><option value="">Selecciona una materia</option></select></label><p class="subtitle">Créditos: <strong>${COURSE_CREDITS} UC</strong> (fijos)</p><small>Los códigos que ya forman parte de tu plan o de otra electiva no se pueden duplicar. Verifica con la Escuela la equivalencia y la categoría de la ranura.</small></div><p id="elective-message" class="form-message" role="status"></p><div class="elective-actions"><button type="button" class="button primary" id="elective-save">Guardar electiva</button>${e?'<button type="button" class="button" id="elective-clear">Limpiar asignación</button>':''}</div></section>`;}
  function fillElectiveCourses(selected=''){const m=minors.find(m=>m.id===$('elective-minor-id').value);$('elective-course-id').innerHTML='<option value="">Selecciona una materia</option>'+(m?.courses.map(mc=>{const d=duplicate(mc.code,drawerCode);return `<option value="${esc(mc.code)}" ${d?'disabled':''}>${esc(mc.name)} · ${esc(mc.code)} · ${COURSE_CREDITS} UC${d?` — ${approved(d.code)?'Ya cursada':'Ya incluida'} (${d.isElectiveSlot?'otra electiva':'obligatoria'})`:''}</option>`;}).join('')||'');$('elective-course-id').value=selected;}
  function initElectiveEditor(){const e=electives[drawerCode];if(!$('elective-minor-id'))return;$('elective-minor-id').value=e?.minorId||'';fillElectiveCourses(e?.courseCode||'');}
  // El drawer original se mantiene; inicializamos únicamente los nuevos selectores.
  const originalRenderDrawer=renderDrawer;renderDrawer=function(){originalRenderDrawer();initElectiveEditor();};
  $('drawer-content').addEventListener('change',e=>{if(e.target.id==='elective-minor-id')fillElectiveCourses();});
  $('drawer-content').addEventListener('click',e=>{const mode=e.target.closest('[data-elective-mode]');if(mode){const isMinor=mode.dataset.electiveMode==='minor';$('elective-tabs').dataset.mode=isMinor?'register':'login';for(const b of $('elective-tabs').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===mode));$('elective-free').hidden=isMinor;$('elective-minor').hidden=!isMinor;$('elective-message').textContent='';return;}if(e.target.closest('#elective-clear')){const slot=drawerCode;askModal('Limpiar electiva','Se eliminarán la asignación, el estado, la nota y el período de esta ranura.',()=>{delete electives[slot];state[slot]={status:PENDING,grade:null,period:''};save();renderAll();toast('Electiva liberada.');});return;}if(!e.target.closest('#elective-save'))return;const slot=drawerCode,c=byCode.get(slot);let next;const error=msg=>$('elective-message').textContent=msg;if($('elective-tabs').dataset.mode==='register'){const m=minors.find(m=>m.id===$('elective-minor-id').value),mc=m?.courses.find(mc=>mc.code===$('elective-course-id').value);if(!mc)return error('Selecciona el Minor y la materia.');if(duplicate(mc.code,slot))return error('Esta materia ya está incluida en tu plan.');next={mode:'minor',type:'minor',minorId:m.id,courseCode:mc.code,customName:mc.name,credits:COURSE_CREDITS};}else{const name=$('elective-name').value.trim(),code=canonicalCode($('elective-code').value);if(!name)return error('Escribe el nombre de la materia.');if(duplicate(code,slot))return error('Este código ya está incluido en tu plan.');next={mode:'free',type:'xs',minorId:null,courseCode:code,customName:name,credits:COURSE_CREDITS};}const old=electives[slot],changed=old&&(old.courseCode!==next.courseCode||(!next.courseCode&&old.customName!==next.customName));const apply=()=>{electives[slot]=changed?next:{...old,...next};if(changed)state[slot]={status:PENDING,grade:null,period:''};save();renderAll();toast('Electiva guardada.');};if(changed&&(state[slot].status!==PENDING||state[slot].grade!==null||state[slot].period))askModal('Cambiar electiva','Se reiniciará el registro académico de la materia anterior.',apply);else apply();});
  // Perfil y persistencia. Las carreras desconocidas se conservan sin modificarlas.
  function freshProfile(name='',email='',id=career.id){return {displayName:name,email,activeCareerId:id,theme:'light',careersProgress:{[id]:{courses:initial(CAREERS[id]),electives:{},selectedMinorIds:[],selectedMinorId:null,minorProgress:{},minorChoices:{},...(id==='sistemas'?{systemsElectivesMigrated:true}:{})}}};}
  function normalizeProfile(raw){
    const x=raw&&typeof raw==='object'?raw:{},id=Object.hasOwn(CAREERS,x.activeCareerId)?x.activeCareerId:Object.keys(CAREERS)[0];
    const p={displayName:typeof x.displayName==='string'?x.displayName:'',email:typeof x.email==='string'?x.email:'',activeCareerId:id,theme:x.theme==='dark'?'dark':'light',careersProgress:copy(x.careersProgress||{})};
    for(const [key,plan] of Object.entries(CAREERS)){
      if(!p.careersProgress[key]&&key!==id)continue;
      const progress=p.careersProgress[key]||{}, records=progress.courses||{}, assignments=progress.electives||{};
      const clean={...records},slots={...assignments};
      for(const c of plan.courses){
        const r=records[c.code],v=assignments[c.code];
        clean[c.code]=r&&statuses.includes(r.status)?{...r,status:r.status,grade:typeof r.grade==='number'&&Number.isFinite(r.grade)&&r.grade>=0&&r.grade<=20?r.grade:null,period:typeof r.period==='string'?r.period:''}:{status:v?.completed===true?APPROVED:PENDING,grade:null,period:''};
        if(c.isElectiveSlot&&v&&typeof v.customName==='string'&&v.customName.trim()){const mode=v.mode==='minor'||v.type==='minor'?'minor':'free';slots[c.code]={...v,credits:COURSE_CREDITS,mode,type:mode==='minor'?'minor':'xs',minorId:mode==='minor'?v.minorId??null:null,courseCode:typeof v.courseCode==='string'?v.courseCode:'',completed:clean[c.code].status===APPROVED};}
        else if(c.isElectiveSlot&&v){/* Keep malformed historic data in a separate archive, not in the live UI. */(progress.legacyElectives??={})[c.code]=v;delete slots[c.code];}
      }
      if(key==='sistemas'&&!progress.systemsElectivesMigrated){
        const legacy=[['FGE01','FGE01','Psicología Positiva','',null],['FGEEJ05','FGE02','Introducción a la Bioética','FGEEJ05','proteccion_datos'],['FPTAK03','FGE03','Teoría de Juegos','FPTAK03','investigacion_operaciones'],['FPTPI16','FGE04','Inteligencia de Negocios','FPTPI16','analisis_datos']];
        for(const [old,slot,name,code,minorId] of legacy){const r=records[old],meaningful=r&&(r.status===APPROVED||r.status===ACTIVE||r.grade!=null||r.period);if(!meaningful||slots[slot]||slot!==old&&(records[slot]?.status&&records[slot].status!==PENDING||records[slot]?.grade!=null||records[slot]?.period))continue;
          const status=statuses.includes(r.status)?r.status:PENDING;clean[slot]={...r,status,grade:r.grade??null,period:r.period??''};slots[slot]={mode:minorId?'minor':'free',type:minorId?'minor':'xs',minorId,courseCode:code,customName:name,credits:3,completed:status===APPROVED};
          (progress.legacyCourses??={})[old]=copy(r);
        }
        progress.systemsElectivesMigrated=true;
      }
      const ids=normalizeSelectedMinorIds(progress);
      p.careersProgress[key]={...progress,courses:clean,electives:slots,selectedMinorIds:ids,selectedMinorId:ids[0]??null,minorProgress:progress.minorProgress&&typeof progress.minorProgress==='object'?progress.minorProgress:{},minorChoices:progress.minorChoices&&typeof progress.minorChoices==='object'&&!Array.isArray(progress.minorChoices)?progress.minorChoices:{}};
    }
    return p;
  }
  function activateCareer(id){career=CAREERS[id];courses=career.courses;byCode=new Map(courses.map(c=>[c.code,c]));roman=Array.from({length:Math.max(...courses.map(c=>c.trimester))},(_,i)=>romanize(i+1));const progress=profile.careersProgress[id]??={courses:initial(),electives:{},selectedMinorIds:[],selectedMinorId:null,minorProgress:{},minorChoices:{},...(id==='sistemas'?{systemsElectivesMigrated:true}:{})};state=progress.courses;electives=progress.electives;profile.activeCareerId=id;closeDrawer();filter='all';$('search').value='';$('clear-search').hidden=true;$('note-term').innerHTML='<option value="all">Todos</option>'+roman.map((r,i)=>`<option value="${i+1}">${r}</option>`).join('');$('career-heading').innerHTML=esc(career.name)+'<span class="brand-dot">.</span>';$('brand-career').textContent='UNIMET / '+(career.shortName||career.id.toUpperCase());$('career-subtitle').textContent=`Plan de estudios · ${roman.length} trimestres · ${courses.length} materias`;lastStats=null;renderAll();}
  function updateAvatar(){const name=profile?.displayName||profile?.email||'Modo local';$('profile-open').textContent=name.trim().split(/\s+/).slice(0,2).map(w=>w[0]?.toUpperCase()).join('')||'ML';}
  function applyProfile(p){const previous=profile?.activeCareerId,wasVisible=!$('workspace').hidden;profile=normalizeProfile(p);if(previous!==profile.activeCareerId||!wasVisible)activateCareer(profile.activeCareerId);else{state=profile.careersProgress[career.id].courses;electives=profile.careersProgress[career.id].electives;renderAll();}setTheme(profile.theme==='dark');updateAvatar();}
  function showWorkspace(){ $('access').hidden=true;$('workspace').hidden=false;moveIndicator();scheduleLines();$('flow-panel').classList.add('stagger');}
  function showAccess(view){closeDrawer();if($('profile').open)$('profile').close();$('workspace').hidden=true;$('access').hidden=false;for(const [key,id] of [['loader','access-loader'],['setup','setup-view'],['auth','auth-view']])$(id).hidden=view!==key;}
  function clearStartupTimer(){clearTimeout(startupTimer);clearTimeout(slowTimer);startupTimer=null;slowTimer=null;}
  function cancelCloud(){sessionEpoch++;if(stopSnapshot){stopSnapshot();stopSnapshot=null;}}
  function cancelStartup(){clearStartupTimer();bootGeneration++;if(stopAuth){stopAuth();stopAuth=null;}cancelCloud();}
  function startupFailure(stage,err){
    cancelStartup();sessionMode=null;sessionUser=null;profile=null;cloudBaseline=null;cloudMeta=null;remoteDeferred=null;
    showAccess('setup');
    $('setup-message').textContent=stage+'\n'+errorMessage(err);
    $('local-start').hidden=false;$('startup-retry').hidden=false;$('startup-signout').hidden=!auth?.currentUser;
  }
  function startupWatch(stage,valid){clearStartupTimer();startupStage=stage;$('loader-message').textContent=stage+'…';startupTimer=setTimeout(()=>{if(valid())startupFailure(stage,Object.assign(new Error('Tiempo de espera agotado (8 s) en esta etapa.'),{code:'startup/timeout'}));},STARTUP_TIMEOUT);}
  function localStart(){cancelStartup();sessionMode='local';sessionUser=null;cloudBaseline=null;cloudMeta=null;remoteDeferred=null;let p=freshProfile('Modo local','',Object.keys(CAREERS)[0]);try{const saved=localStorage.getItem(storageKey);if(saved)p=normalizeProfile(JSON.parse(saved));else{const legacy=localStorage.getItem('mi-ruta-sistemas:v1');if(legacy){p.careersProgress.sistemas.courses=validateState(JSON.parse(legacy));delete p.careersProgress.sistemas.systemsElectivesMigrated;}p.theme=localStorage.getItem(themeKey)==='dark'?'dark':'light';}}catch{}applyProfile(p);showWorkspace();save();}
  // Escrituras granulares: evita sobrescribir el progreso de otra carrera o campos editados en otro dispositivo.
  function cloudDiff(before,after,path=[],out=[]){if(same(before,after))return out;if(after===undefined){out.push([path,firestoreSDK.deleteField()]);return out;}if(path.length===4&&path[0]==='careersProgress'&&path[2]==='electives'){out.push([path,after]);return out;}if(after&&typeof after==='object'&&!Array.isArray(after)){for(const key of new Set([...Object.keys(before||{}),...Object.keys(after)]))cloudDiff(before?.[key],after[key],[...path,key],out);if(!Object.keys(after).length&&before===undefined)out.push([path,{}]);}else out.push([path,after]);return out;}
  function migrationBaseline(raw,normalized){
    const baseline=copy(normalized);
    for(const [id,progress] of Object.entries(normalized.careersProgress)){
      const old=raw.careersProgress?.[id];
      if(!old||!Object.hasOwn(CAREERS,id))continue;
      const target=baseline.careersProgress[id];
      for(const field of ['selectedMinorIds','selectedMinorId']){
        if(Object.hasOwn(old,field))target[field]=copy(old[field]);else delete target[field];
      }
      for(const course of CAREERS[id].courses){
        const before=old.electives?.[course.code],after=target.electives?.[course.code];
        if(!course.isElectiveSlot||!before||!after)continue;
        if(Object.hasOwn(before,'credits'))after.credits=before.credits;else delete after.credits;
      }
    }
    const oldSystems=raw.careersProgress?.sistemas;
    if(oldSystems&&!oldSystems.systemsElectivesMigrated&&normalized.careersProgress.sistemas?.systemsElectivesMigrated)baseline.careersProgress.sistemas=copy(oldSystems);
    return baseline;
  }
  function writeCloud(){if(!sessionUser||!cloudBaseline)return;const p=copy(currentProfile()),before=cloudBaseline,changes=cloudDiff(before,p);if(!changes.length)return;cloudBaseline=p;cloudError=false;syncLabel(navigator.onLine?'Guardando...':'Sin conexión',navigator.onLine?'saving':'offline');const uid=sessionUser.uid,epoch=sessionEpoch,ref=firestoreSDK.doc(db,'users',uid);const payload={},fields=[];for(const [path,value] of changes){let obj=payload;for(const k of path.slice(0,-1))obj=obj[k]??={};obj[path.at(-1)]=value;fields.push(new firestoreSDK.FieldPath(...path));}payload.updatedAt=firestoreSDK.serverTimestamp();fields.push('updatedAt');firestoreSDK.setDoc(ref,payload,{mergeFields:fields}).catch(err=>{if(epoch!==sessionEpoch)return;cloudError=true;if(same(cloudBaseline,p))cloudBaseline=before;syncLabel('Error de sincronización','offline');toast(errorMessage(err));});}
  function updateCloudIndicator(){if(sessionMode!=='cloud')return;if(cloudError)syncLabel('Error de sincronización','offline');else if(!navigator.onLine||cloudMeta?.fromCache&&!cloudMeta?.hasPendingWrites)syncLabel('Sin conexión','offline');else if(!cloudMeta||cloudMeta.hasPendingWrites)syncLabel('Guardando...','saving');else syncLabel('Sincronizado');}
  function startCloud(user){
    clearStartupTimer();cancelCloud();const epoch=sessionEpoch;
    sessionMode='cloud';sessionUser=user;profile=null;cloudBaseline=null;cloudMeta=null;cloudError=false;remoteDeferred=null;
    let initialized=false,creating=false,cloudStage='Cloud Firestore: onSnapshot — esperando lectura del servidor';
    const current=()=>epoch===sessionEpoch&&sessionMode==='cloud';
    const fail=err=>{if(!current())return;cloudError=true;if(!initialized)startupFailure(cloudStage,err);else{updateCloudIndicator();toast(errorMessage(err));}};
    try{
      showAccess('loader');startupStage=cloudStage;$('loader-message').textContent=cloudStage+'…';
      // La lectura inicial puede tardar más que Authentication. No cancelar el listener
      // si hay una demora: puede recuperarse sin perder la sesión autenticada.
      function watchCloud(){clearStartupTimer();startupStage=cloudStage;startupTimer=setTimeout(async()=>{
        if(!current()||initialized)return;
        showAccess('setup');
        $('setup-message').textContent=cloudStage+' [startup/timeout]: no respondió en 8 segundos. La sesión está autenticada. Comprobando acceso HTTPS…';
        $('local-start').hidden=false;$('startup-retry').hidden=false;$('startup-signout').hidden=false;
        // Diagnóstico de solo lectura por HTTPS; el token nunca se registra ni muestra.
        const controller=new AbortController();let diagnosticTimer;
        try{
          const diagnostic=async()=>{
            const token=await user.getIdToken();
            if(!current()||initialized)return '';
            const url='https://firestore.googleapis.com/v1/projects/'+encodeURIComponent(firebaseConfig.projectId)+'/databases/(default)/documents/users/'+encodeURIComponent(user.uid);
            const res=await fetch(url,{headers:{Authorization:'Bearer '+token},signal:controller.signal,cache:'no-store'});
            if(res.ok)return 'La lectura HTTPS funciona. El canal de sincronización en tiempo real está tardando o bloqueado.';
            const body=await res.json().catch(()=>({}));
            const detail=body.error?.message||res.statusText||'Sin detalle';
            if(res.status===404&&/document.*not found/i.test(detail))return 'El perfil todavía no existe en Firestore. La app intentará crearlo de forma segura al confirmar la conexión.';
            return 'Firestore respondió HTTP '+res.status+' ['+(body.error?.status||'error')+']: '+detail;
          };
          const detail=await Promise.race([diagnostic(),new Promise((_,reject)=>{diagnosticTimer=setTimeout(()=>{controller.abort();reject(new Error('La comprobación HTTPS tampoco respondió en 8 s.'));},8000);})]);
          if(current()&&!initialized)$('setup-message').textContent=cloudStage+' [startup/timeout]: 8 segundos. '+detail+' Puedes reintentar o continuar en modo local; no se han reemplazado tus datos.';
        }catch(err){if(current()&&!initialized)$('setup-message').textContent=cloudStage+' [startup/timeout]: 8 segundos. Diagnóstico HTTPS: '+errorMessage(err)+' Puedes reintentar o continuar en modo local.';}
        finally{clearTimeout(diagnosticTimer);controller.abort();}
      },FIRESTORE_TIMEOUT);}
      watchCloud();
      const ref=firestoreSDK.doc(db,'users',user.uid);
      const unsubscribe=firestoreSDK.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
        if(!current())return;
        try{
          cloudMeta=snap.metadata;
          // No abrir ni crear un perfil desde una respuesta inicial solo en caché o una escritura no confirmada.
          if(!initialized&&(snap.metadata.fromCache||snap.metadata.hasPendingWrites))return;
          if(!snap.exists()){
            if(initialized){fail(Object.assign(new Error('El documento de perfil ya no existe.'),{code:'not-found'}));return;}
            if(creating)return;creating=true;
            cloudStage='Cloud Firestore: runTransaction — creación del perfil';$('loader-message').textContent=cloudStage+'…';if(!$('access-loader').hidden)watchCloud();else $('setup-message').textContent=cloudStage+'… Seguimos intentando conectar.';
            const info=signupInfo?.email.toLowerCase()===user.email?.toLowerCase()?signupInfo:null;
            const p=freshProfile(info?.name||user.displayName||'',user.email||'',info?.career||Object.keys(CAREERS)[0]);
            // Crear únicamente si sigue sin existir; evita sustituir datos de una sesión concurrente.
            firestoreSDK.runTransaction(db,async transaction=>{const existing=await transaction.get(ref);if(current()&&!existing.exists())transaction.set(ref,{...p,updatedAt:firestoreSDK.serverTimestamp()});}).catch(fail);
            return;
          }
          const raw=snap.data(),p=normalizeProfile(raw);p.email=user.email||p.email;
          if(!initialized){cloudBaseline=migrationBaseline(raw,p);signupInfo=null;applyProfile(p);showWorkspace();initialized=true;clearStartupTimer();if(!same(cloudBaseline,p))writeCloud();}
          else if(!same(p,currentProfile())){cloudBaseline=copy(p);const focused=document.activeElement;if(focused?.matches('input[data-field]')||focused?.closest('.elective-editor')){if(p.activeCareerId===career.id){profile=p;state=p.careersProgress[career.id].courses;electives=p.careersProgress[career.id].electives;setTheme(p.theme==='dark');updateAvatar();remoteDeferred=true;}else{remoteDeferred=null;applyProfile(p);}}else{remoteDeferred=null;applyProfile(p);}}
          else{cloudBaseline=copy(p);}
          updateCloudIndicator();
        }catch(err){fail(err);}
      },fail);
      if(current())stopSnapshot=unsubscribe;else unsubscribe();
    }catch(err){fail(err);}
  }
  document.addEventListener('focusout',()=>setTimeout(()=>{if(remoteDeferred&&!document.activeElement?.matches('input[data-field]')&&!document.activeElement?.closest('.elective-editor')){remoteDeferred=null;renderAll();}},0));
  window.addEventListener('online',updateCloudIndicator);window.addEventListener('offline',updateCloudIndicator);
  const errors={'auth/email-already-in-use':'Este correo ya está registrado.','auth/weak-password':'La contraseña debe tener al menos seis caracteres.','auth/invalid-credential':'El correo o la contraseña no son correctos.','auth/wrong-password':'La contraseña no es correcta.','auth/user-not-found':'No se encontró la cuenta.','auth/invalid-email':'El correo no es válido.','auth/missing-email':'Escribe tu correo electrónico.','auth/missing-password':'Escribe tu contraseña.','auth/too-many-requests':'Demasiados intentos. Intenta nuevamente más tarde.','auth/network-request-failed':'No hay conexión. Revisa tu red.','auth/user-disabled':'Esta cuenta está deshabilitada.','auth/operation-not-allowed':'Activa el acceso por correo y contraseña en Firebase.','auth/unauthorized-domain':'Autoriza este dominio en Firebase Authentication.','auth/invalid-api-key':'La clave de Firebase no es válida.','auth/requires-recent-login':'Vuelve a iniciar sesión para continuar.','auth/configuration-not-found':'No se encontró la configuración de Authentication.','permission-denied':'No tienes permiso. Revisa las reglas de Cloud Firestore.','unavailable':'El servicio no está disponible. Revisa tu conexión.','auth/internal-error':'Ocurrió un error interno de autenticación.'};
  function errorMessage(err){const code=err?.code||err?.name||'error';const detail=err?.message||String(err??'Error desconocido');return (errors[code]||errors[String(code).replace(/^firestore\//,'')]||'No se pudo completar la operación.')+' ['+code+'] '+detail;}
  const careerOptions=()=>Object.values(CAREERS).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  $('auth-career').innerHTML=careerOptions();$('profile-career').innerHTML=careerOptions();
  $('access-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-auth-mode]');if(!b)return;authMode=b.dataset.authMode;const reg=authMode==='register';$('access-tabs').dataset.mode=authMode;for(const b of $('access-tabs').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.authMode===authMode));$('auth-name-wrap').hidden=!reg;$('auth-name').required=reg;$('auth-career-wrap').hidden=!reg;$('auth-password').autocomplete=reg?'new-password':'current-password';$('forgot').hidden=reg;$('auth-submit').textContent=reg?'Crear cuenta':'Iniciar sesión';$('auth-message').textContent='';});
  $('password-toggle').addEventListener('click',()=>{const input=$('auth-password');input.type=input.type==='password'?'text':'password';$('password-toggle').setAttribute('aria-label',input.type==='password'?'Mostrar contraseña':'Ocultar contraseña');});
  $('auth-form').addEventListener('submit',async e=>{e.preventDefault();const email=$('auth-email').value.trim(),pw=$('auth-password').value,name=$('auth-name').value.trim();$('auth-submit').disabled=true;$('auth-message').textContent='';try{if(authMode==='register'){if(!name)throw {code:'name-required'};signupInfo={email,name,career:$('auth-career').value};const result=await authSDK.createUserWithEmailAndPassword(auth,email,pw);await authSDK.updateProfile(result.user,{displayName:name});}else{signupInfo=null;await authSDK.signInWithEmailAndPassword(auth,email,pw);}$('auth-password').value='';}catch(err){$('auth-message').textContent=err.code==='name-required'?'Escribe tu nombre completo.':errorMessage(err);}finally{$('auth-submit').disabled=false;}});
  $('forgot').addEventListener('click',async()=>{const input=$('auth-email');if(!input.value||!input.checkValidity()){ $('auth-message').textContent='Escribe un correo válido para recuperar tu contraseña.';input.focus();return;}try{await authSDK.sendPasswordResetEmail(auth,input.value.trim());$('auth-message').textContent='Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.';}catch(err){$('auth-message').textContent=errorMessage(err);}});
  $('local-start').addEventListener('click',localStart);$('loader-local').addEventListener('click',localStart);$('auth-local').addEventListener('click',localStart);
  $('startup-signout').addEventListener('click',async()=>{try{await authSDK.signOut(auth);boot();}catch(err){startupFailure('No se pudo cerrar la sesión.',err);}});
  $('profile-open').addEventListener('click',()=>{$('profile-name').value=profile.displayName;$('profile-email').value=profile.email||'Modo local';$('profile-career').value=career.id;$('profile-message').textContent='';$('logout').textContent=sessionMode==='local'?'Salir del modo local':'Cerrar sesión';$('profile').showModal();});
  $('profile-close').addEventListener('click',()=>$('profile').close());$('profile-form').addEventListener('submit',async e=>{e.preventDefault();const name=$('profile-name').value.trim(),id=$('profile-career').value;if(!name||!Object.hasOwn(CAREERS,id))return;profile.displayName=name;if(id!==career.id){currentProfile();activateCareer(id);}updateAvatar();save();$('profile').close();if(sessionUser)try{await authSDK.updateProfile(sessionUser,{displayName:name});}catch(err){toast(errorMessage(err));}});
  $('logout').addEventListener('click',async()=>{if(sessionMode==='cloud'){if(cloudMeta?.hasPendingWrites||$('save-state').dataset.sync==='saving'||cloudError){$('profile-message').textContent='Hay cambios sin confirmar. Recupera la conexión antes de cerrar sesión.';return;}try{await authSDK.signOut(auth);}catch(err){$('profile-message').textContent=errorMessage(err);}}else{sessionMode=null;profile=null;try{if(auth?.currentUser)await authSDK.signOut(auth);boot();}catch(err){startupFailure('No se pudo cerrar la sesión.',err);}}});
  $('export').addEventListener('click',()=>{const backup={schemaVersion:2,plan:'UNIMET',exportedAt:new Date().toISOString(),profile:copy(currentProfile())};const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='mi-ruta-unimet-respaldo.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Respaldo JSON exportado.');});
  $('import').addEventListener('click',()=>$('import-file').click());$('import-file').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{const backup=JSON.parse(await file.text());let incoming;if(backup.schemaVersion===1&&backup.plan==='UNIMET-SISTEMAS'&&career.id==='sistemas'){incoming=copy(currentProfile());incoming.careersProgress.sistemas={courses:validateState(backup.state),electives:{}};}else if(backup.schemaVersion===2&&backup.plan==='UNIMET'&&backup.profile?.careersProgress){incoming=normalizeProfile(backup.profile);incoming.displayName=profile.displayName;incoming.email=profile.email;incoming.careersProgress={...profile.careersProgress,...incoming.careersProgress};}else throw Error('El respaldo no corresponde a Mi ruta UNIMET.');askModal('Importar respaldo','Se reemplazará el progreso de las carreras incluidas en el respaldo.',()=>{applyProfile(incoming);save();toast('Respaldo importado.');});}catch(err){toast('No se pudo importar: '+err.message);}finally{e.target.value='';}});
  $('reset').addEventListener('click',()=>askModal('Restaurar estado inicial','Se borrarán los estados, notas, períodos, electivas y el seguimiento de Minors de la carrera activa. Las otras carreras se conservarán.',()=>{state=initial();electives={};profile.careersProgress[career.id].minorProgress={};profile.careersProgress[career.id].minorChoices={};profile.careersProgress[career.id].selectedMinorIds=[];profile.careersProgress[career.id].selectedMinorId=null;save();renderAll();toast('Estado inicial restaurado.');}));
  async function boot(){
    cancelStartup();const generation=bootGeneration;
    const current=()=>generation===bootGeneration&&sessionMode!=='local';
    sessionMode=null;
    try{
      showAccess('loader');$('loader-message').textContent='Comprobando sesión…';
      $('local-start').hidden=false;$('startup-retry').hidden=true;$('startup-signout').hidden=true;
      if(!isFirebaseConfigured){$('setup-message').textContent='Para activar las cuentas, pega las llaves de tu proyecto en firebase-config.js.';showAccess('setup');return;}
      startupWatch('Firebase: inicialización del SDK',current);
      await initializeFirebase(stage=>{if(current())startupWatch(stage,current);});
      if(!current())return;
      startupWatch('Firebase Authentication: onAuthStateChanged — comprobando sesión',current);
      const fail=err=>{if(current())startupFailure('Error de Firebase Authentication.',err);};
      const unsubscribe=authSDK.onAuthStateChanged(auth,user=>{
        if(!current())return;
        try{
          clearStartupTimer();
          if(user)startCloud(user);
          else{cancelCloud();sessionMode=null;sessionUser=null;profile=null;cloudBaseline=null;remoteDeferred=null;signupInfo=null;showAccess('auth');}
        }catch(err){fail(err);}
      },fail);
      if(current())stopAuth=unsubscribe;else unsubscribe();
    }catch(err){if(current())startupFailure(startupStage,err);}
  }
  function reportGlobalError(error,origin){
    const message=origin+' · '+errorMessage(error);
    if(!$('workspace').hidden){$('runtime-error').textContent=message;$('runtime-error').hidden=false;return;}
    if(!$('auth-view').hidden){$('auth-message').textContent=message;return;}
    startupFailure(startupStage+' · '+origin,error);
  }
  document.fonts?.ready.then(()=>{moveIndicator();scheduleLines();});boot();
  return reportGlobalError;
}
