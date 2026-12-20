// Départ d'un défi de la page Simulateur (comme le chariot et le pont roulant, demande 270) :
// 1. Inspection avant utilisation, en pages : pourquoi inspecter → tour visuel → élingues et essais → résultat.
//    Cartes à dessin (src/inspection-art.js), 4 par rangée, qu'on retourne pour lire le constat ; Conforme ou
//    Non conforme. Aucun point affiché (demande 271) : le résultat dit ce qui est juste et ce qui est à revoir ;
//    les écarts passent au bilan du défi (FREE_FAULTS 'insp-manque', 'insp-faux').
// 2. Fiche de départ : plan du défi, consigne courte, commandes de l'appareil en dessin, niveau ; pas de tableau de
//    touches ni de score. Commencer ouvre la grue (FreeCrane.startEx).
// Réglage : Réglages › Aides au simulateur, « Inspection avant chaque défi » (settings.inspection).
import { INSPECTION, FREE_LOADS, FREE_LEVELS } from './data.js';
import { inspectionArt, inspectionViews } from './inspection-art.js';
import { exercisePlanSVG } from './chantier.js';
import { controlsArt } from './manette.js';
import { hasDemo } from './pilote.js';
import { icon } from './phone-ui.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const FLIP = '<svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 3v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 21v-5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export class Depart {
  constructor(app) {
    this.app = app;
    $('#insp-cancel').onclick = () => this.backInspection();
    $('#insp-submit').onclick = () => this.submitInspection();
    $('#brief-back').onclick = () => this.back();
    $('#brief-go').onclick = () => this.go(false);
    $('#brief-demo').onclick = () => this.go(true);
    addEventListener('resize', () => { if (this.app.mode !== 'depart') return; this.fit('#inspection .insp-modal', '#insp-list'); this.fit('#brief .modal', '#brief .pb-body'); });
    addEventListener('keydown', (e) => {
      if (this.app.mode !== 'depart' || e.key !== 'Escape') return;
      e.preventDefault();
      if (!$('#inspection').classList.contains('hidden')) this.backInspection(); else this.back();
    });
  }

  // ex : un défi (src/libre-ex.js) ; onGo(id, demo, faults) ouvre la grue
  open(ex, onGo) {
    this.ex = ex; this.onGo = onGo; this.faults = [];
    this.app.narrator.stop();
    this.app.mode = 'depart';
    if (this.app.settings.inspection !== false) this.startInspection(); else this.showBrief();
  }
  back() { this.app.backToMenu('grue'); }
  go(demo) {
    const ex = this.ex;
    this.app.showScreen(null);
    this.onGo(ex.id, demo, demo ? [] : this.faults);
  }

  // ------------------------------------------------------------- inspection
  startInspection() {
    this.app.showScreen('#inspection');
    const defect = Math.random() < 0.5 ? INSPECTION[Math.floor(Math.random() * INSPECTION.length)].k : null;
    // dessin de chaque carte : une des vérifications qu'elle réunit, tirée au hasard (conforme ou non)
    const view = Object.fromEntries(INSPECTION.map((c) => [c.k, Math.floor(Math.random() * inspectionViews(c.k))]));
    const cats = [...new Set(INSPECTION.map((c) => c.cat))];
    this.insp = { defect, view, answers: {}, page: 0, cats, done: false };
    this.renderInspection();
  }
  pages() { return ['Pourquoi inspecter ?', ...this.insp.cats, 'Résultat']; }
  // texte de la défectuosité tirée : celle du dessin affiché
  badText(it) { return it.bad[(this.insp.view[it.k] || 0) % it.bad.length]; }
  renderInspection() {
    const I = this.insp, pages = this.pages(), last = pages.length - 1;
    $('#insp-steps').innerHTML = pages.map((t, k) => `<li class="${k === I.page ? 'on' : k < I.page ? 'done' : ''}"><span>${k + 1}</span>${esc(t)}</li>`).join('');
    $('#insp-result').classList.add('hidden');
    let html = '';
    if (I.page === 0) {
      html = `<div class="insp-why">
        <p class="insp-lead">Chaque jour d'utilisation, <b>inspectez le camion-grue</b> avant de le déplier.</p>
        <ul>
          <li>D'abord le <b>tour visuel</b>, grue rangée. Ensuite, les <b>élingues</b>, le <b>poste</b> et les <b>essais</b> au poste de commande.</li>
          <li>Un point <b>non conforme</b> : la grue reste <b>hors service</b>. Avisez votre supérieur immédiat.</li>
        </ul>
        <div class="insp-how"><b>Comment faire</b>
          <ol>
            <li>Regardez le <b>dessin</b> de chaque carte.</li>
            <li>Choisissez <b class="good">${icon('check')} Conforme</b> ou <b class="bad">${icon('x')} Non conforme</b>.</li>
            <li>Pas clair? <b>Cliquez sur la carte</b> pour lire le constat.</li>
          </ol>
        </div>
        <p class="note insp-src">Source : CSTC, art. 2.15.1 et annexe 9 ; manuel du fabricant.</p>
      </div>`;
    } else if (I.page < last) {
      const cat = I.cats[I.page - 1], items = INSPECTION.filter((c) => c.cat === cat);
      html = `<p class="insp-lead">${['', 'Faites le tour du camion-grue, grue rangée.', 'Vérifiez les élingues, le tableau de charge et l’extincteur.', 'Essayez les commandes à vide.'][I.page] || ''} Choisissez <b>Conforme</b> ou <b>Non conforme</b>.</p>
        <p class="flip-hint">${FLIP}<span><b>Cliquez sur une carte pour la retourner.</b> Le verso donne le constat.</span></p><div class="ic-grid cg-ic-grid${this.flipped ? '' : ' hint'}" style="--ic-cols:${items.length > 4 ? Math.ceil(items.length / 2) : items.length}">`;   // 6 = 3 + 3, 8 = 4 + 4 (demande 278)
      for (const it of items) {
        const a = I.answers[it.k], bad = it.k === I.defect;
        html += `<div class="ic${a ? ' answered' : ''}" data-id="${it.k}">
          <div class="ic-flip" role="button" tabindex="0" title="Cliquez pour retourner la carte"><div class="ic-in">
            <div class="ic-face ic-front">${inspectionArt(it.k, bad, I.view[it.k])}<b>${esc(it.t)}</b><span class="ic-turn">${FLIP}Retourner</span></div>
            <div class="ic-face ic-back"><b>${esc(it.t)}</b><p>${esc(bad ? this.badText(it) : it.ok)}</p><span class="ic-turn">${FLIP}Voir le dessin</span></div>
          </div></div>
          <div class="choice"><button data-v="ok" class="${a === 'ok' ? 'sel-ok' : ''}">${icon('check')} Conforme</button><button data-v="bad" class="${a === 'bad' ? 'sel-bad' : ''}">${icon('x')} Non conforme</button></div></div>`;
      }
      html += '</div>';
    } else html = this.resultHtml();
    $('#insp-list').innerHTML = html;
    $$('#insp-list .ic').forEach((row) => {
      row.querySelectorAll('.choice button').forEach((b) => b.addEventListener('click', () => {
        if (I.done) return;
        I.answers[row.dataset.id] = b.dataset.v;
        row.classList.add('answered');
        row.querySelectorAll('.choice button').forEach((x) => x.classList.remove('sel-ok', 'sel-bad'));
        b.classList.add(b.dataset.v === 'ok' ? 'sel-ok' : 'sel-bad');
      }));
      const f = row.querySelector('.ic-flip');
      const turn = () => { row.classList.toggle('flipped'); this.flipped = true; $$('#insp-list .ic-grid.hint').forEach((g) => g.classList.remove('hint')); };
      f.addEventListener('click', turn);
      f.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    });
    $('#inspection .insp-modal').classList.toggle('insp-intro', I.page === 0 || I.page === last);   // pages de lecture : moins larges
    $('#insp-submit').innerHTML = `${I.page === 0 ? 'Commencer l\'inspection' : I.page === last ? 'Continuer' : I.page === last - 1 ? 'Voir le résultat' : 'Suivant'} ${icon('forward')}`;
    $('#insp-cancel').innerHTML = I.page === 0 || I.page === last ? 'Défis' : `${icon('back')} Retour`;
    $('#insp-list').scrollTop = 0;
    this.fit('#inspection .insp-modal', '#insp-list');
    requestAnimationFrame(() => this.fit('#inspection .insp-modal', '#insp-list'));
  }
  // chaque page tient dans la fenêtre (comme le chariot) : le contenu se réduit juste assez, au plus 15 % ;
  // sinon la fenêtre défile (les boutons restent visibles)
  fit(modalSel, bodySel) {
    const m = $(modalSel), body = $(bodySel);
    if (!m || !body) return;
    body.style.zoom = '';
    // étapes de l'inspection à côté du titre ; sous le titre si elles ne tiennent pas sur une ligne (texte agrandi)
    const st = m.querySelector('.insp-steps');
    if (st) { m.classList.remove('steps-below'); const li = st.querySelector('li'); if (li && (st.offsetHeight > li.offsetHeight * 1.6 || st.getBoundingClientRect().top - m.getBoundingClientRect().top > 2 * li.offsetHeight)) m.classList.add('steps-below'); }
    if (m.offsetParent === null || innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    // fiche de départ trop haute (petit écran, texte agrandi) : en-tête sur une ligne, image et légende plus petites
    if (m.classList.contains('cg-brief')) { m.classList.remove('tight'); if (!fits()) m.classList.add('tight'); }
    if (fits()) return;
    let lo = 0.85, hi = 1;
    body.style.zoom = '0.85';
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; body.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    body.style.zoom = String(lo);
  }
  submitInspection() {
    const I = this.insp, last = this.pages().length - 1;
    if (I.page === last) { this.showBrief(); return; }
    I.page++;
    if (I.page === last) this.grade();
    this.renderInspection();
  }
  backInspection() {
    const I = this.insp;
    if (!I || I.page === 0 || I.page === this.pages().length - 1) { this.back(); return; }
    I.page--;
    this.renderInspection();
  }
  // écarts transmis au bilan du défi (sans points affichés)
  grade() {
    const I = this.insp;
    I.done = true;
    this.faults = [];
    let fp = 0;
    for (const c of INSPECTION) {
      const isBad = c.k === I.defect, said = I.answers[c.k];
      if (isBad && said !== 'bad') this.faults.push('insp-manque');
      else if (!isBad && said === 'bad') fp++;
    }
    if (fp) this.faults.push('insp-faux');
  }
  resultHtml() {
    const I = this.insp, def = INSPECTION.find((c) => c.k === I.defect);
    let msg;
    if (def && I.answers[def.k] === 'bad') msg = `<div class="insp-verdict good"><b>${icon('check')} Bonne détection :</b> « ${esc(this.badText(def))} »<br>L'opérateur <b>met la grue hors service</b> et avise son supérieur immédiat. Pour le défi, vous utilisez une grue conforme.</div>`;
    else if (def) msg = `<div class="insp-verdict bad"><b>${icon('x')} Défectuosité non détectée :</b> « ${esc(this.badText(def))} »<br>Cette grue doit être mise hors service. Pour le défi, vous utilisez une grue conforme.</div>`;
    else msg = `<div class="insp-verdict good"><b>${icon('check')} Aucune défectuosité aujourd'hui.</b> Vous pouvez utiliser la grue.</div>`;
    const fp = INSPECTION.filter((c) => c.k !== I.defect && I.answers[c.k] === 'bad').length;
    if (fp) msg += `<p class="note">${fp > 1 ? `${fp} points conformes sont signalés` : 'Un point conforme est signalé'} à tort.</p>`;
    let recap = '';
    for (const cat of I.cats) {
      recap += `<div><div class="insp-cat">${esc(cat)}</div><ul class="insp-recap">`;
      for (const c of INSPECTION.filter((x) => x.cat === cat)) {
        const isBad = c.k === I.defect, said = I.answers[c.k], right = (isBad && said === 'bad') || (!isBad && said === 'ok');
        recap += `<li class="${right ? 'ok' : 'ko'}"><span>${icon(right ? 'check' : 'x')}</span>${esc(c.t)}<em>${said === 'bad' ? 'non conforme' : said === 'ok' ? 'conforme' : 'non vérifié'}${isBad ? ' · défectuosité' : ''}</em></li>`;
      }
      recap += '</ul></div>';
    }
    return msg + `<div class="insp-recaps">${recap}</div>`;
  }

  // ------------------------------------------------------------- fiche de départ
  showBrief() {
    const ex = this.ex, f = this.app.free;
    this.app.showScreen('#brief');
    $('#brief-title').textContent = ex.t;
    $('#brief-meta').textContent = `${ex.level} · ${ex.steps.length} étapes · ${ex.dur}`;
    // plan du défi élargi en 16 : 9, comme l'image de sa carte (page Simulateur)
    $('#brief-img').innerHTML = exercisePlanSVG(ex, FREE_LOADS).replace(/class="ex-plan" viewBox="0 0 ([\d.]+) ([\d.]+)"([^>]*)>/, (m, w, h, rest) => {
      const W = (+h * 16) / 9, x = (+w - W) / 2;
      return `class="ex-plan" viewBox="${x.toFixed(1)} 0 ${W.toFixed(1)} ${h}" preserveAspectRatio="xMidYMid slice"${rest}><rect x="${x.toFixed(1)}" width="${W.toFixed(1)}" height="${h}" fill="#d8d2c6"/>`;
    });
    $('#brief-text').textContent = ex.d;
    $('#brief-demo').hidden = !hasDemo(ex);
    $('#brief-drive').innerHTML = `<span class="cg-lvl-t">Niveau</span><div class="bd-row">${Object.entries(FREE_LEVELS).map(([k, l]) => `<button type="button" class="bd-btn" data-lvl="${k}" title="${esc(l.d)}"><b>${esc(l.n)}</b></button>`).join('')}</div>`;
    const sync = () => $$('#brief-drive [data-lvl]').forEach((b) => { const on = b.dataset.lvl === f.level; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    $$('#brief-drive [data-lvl]').forEach((b) => { b.onclick = () => { f.setLevel(b.dataset.lvl); sync(); }; });
    sync();
    $('#brief-keys').innerHTML = controlsArt(f.device());
    this.fit('#brief .modal', '#brief .pb-body');
    requestAnimationFrame(() => this.fit('#brief .modal', '#brief .pb-body'));
    const go = $('#brief-go'); if (go) go.focus({ preventScroll: true });
  }
}
