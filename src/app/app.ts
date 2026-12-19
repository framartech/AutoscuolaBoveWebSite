import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Servizio { nome: string; testo: string; icona: string; tag?: string; }
interface Tappa { titolo: string; testo: string; }
interface Foto { src: string; alt: string; didascalia: string; }

const TEL = '081 530 4656';
const TEL_HREF = 'tel:+390815304656';
const WA = '347 784 5090';
const WA_HREF = 'https://wa.me/393477845090';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Autoscuola+Bove+Piazza+IV+Novembre+8+Sant%27Anastasia';
const IG = 'https://www.instagram.com/autoscuolabove/';
const IG2 = 'https://www.instagram.com/marcoboveautoscuola/';

@Component({
  selector: 'app-root',
  template: `
<div class="avviso">Proposta di nuovo sito per Autoscuola Bove, in anteprima: non è il sito ufficiale. I dati segnati <em>da verificare</em> vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="Autoscuola Bove, torna su">
    <img src="logo.png" alt="" width="42" height="42">
    <span>Autoscuola <b>Bove</b></span>
  </a>
  <nav aria-label="Sezioni">
    <a href="#servizi">Patenti e corsi</a>
    <a href="#percorso">Il percorso</a>
    <a href="#opportunita">Opportunità</a>
    <a href="#formazione">Formazione</a>
    <a href="#dove">Contatti</a>
  </nav>
  <a class="btn piccolo magnete" [href]="waHref" target="_blank" rel="noopener">Iscriviti</a>
</header>

<main id="top">
  <!-- HERO -->
  <section class="hero">
    <div class="sole" aria-hidden="true"></div>
    <svg class="gabbiani" viewBox="0 0 1200 400" aria-hidden="true">
      @for (g of gabbiani; track $index) {
        <g class="gabbiano" [attr.transform]="'translate(' + g.x + ' ' + g.y + ') scale(' + g.s + ')'">
          <path class="ala" d="M0 14 C10 2 22 0 30 12 C38 0 50 2 60 14 C50 8 40 10 30 20 C20 10 10 8 0 14Z"/>
        </g>
      }
    </svg>

    <div class="hero-testo">
      <p class="occhiello"><span class="pallino"></span> Sant'Anastasia · Auto · Moto · Nautica</p>
      <h1 class="titolo">
        <span class="riga"><span class="w">La tua</span></span>
        <span class="riga"><span class="w">patente</span></span>
        <span class="riga"><span class="w">parte da <span class="giallo">qui.</span></span></span>
      </h1>
      <p class="sotto">Autoscuola Moto Nautica Bove: patenti per ogni mezzo, CQC, CAP KB, recupero punti, rinnovi e corsi per aziende e privati, in P.zza IV Novembre 8.</p>
      <div class="azioni">
        <a class="btn magnete" [href]="waHref" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg> Scrivici su WhatsApp</a>
        <a class="btn vuoto magnete" [href]="telHref">Chiama {{ tel }}</a>
      </div>
      <ul class="numeri">
        <li><b><span class="conta" data-to="9">9</span></b><span>corsi al giorno, in presenza e online</span></li>
        <li><b><span class="conta" data-to="80">80</span><small>%</small></b><span>del corso coperto dal Bonus Patente</span></li>
        <li><b><span class="conta" data-to="2027">2027</span></b><span>Top Autoscuole ITQF</span></li>
      </ul>
    </div>

    <div class="hero-visual">
      <div class="alone" aria-hidden="true"></div>
      <div class="timbro" aria-hidden="true">
        <svg viewBox="0 0 200 200"><defs><path id="giro" d="M100 100 m-86 0 a86 86 0 1 1 172 0 a86 86 0 1 1 -172 0"/></defs>
          <text><textPath href="#giro" textLength="535" lengthAdjust="spacing">AUTOSCUOLA · MOTO · NAUTICA · BOVE SRL · SANT'ANASTASIA · </textPath></text></svg>
      </div>
      <img class="logo-grande" src="logo.png" alt="Logo Autoscuola Bove: cerchio giallo con due gabbiani e strisce azzurra, verde e blu" width="360" height="360">
      <figure class="polaroid uno"><img src="pollice.jpg" alt="Un ragazzo sorride con i pollici in su dopo l'esame" width="403" height="406"><figcaption>finalmente Bove!</figcaption></figure>
      <figure class="polaroid due"><img src="ragazza.jpg" alt="Una ragazza con gli occhiali sorride felice" width="407" height="476"><figcaption>#oseiboveseiout</figcaption></figure>
    </div>

    <svg class="mare" viewBox="0 0 2400 160" preserveAspectRatio="none" aria-hidden="true">
      <path class="onda o1" d="M0 40 Q150 10 300 40 T600 40 T900 40 T1200 40 T1500 40 T1800 40 T2100 40 T2400 40 V160 H0Z"/>
      <path class="onda o2" d="M0 80 Q150 55 300 80 T600 80 T900 80 T1200 80 T1500 80 T1800 80 T2100 80 T2400 80 V160 H0Z"/>
      <path class="onda o3" d="M0 115 Q150 95 300 115 T600 115 T900 115 T1200 115 T1500 115 T1800 115 T2100 115 T2400 115 V160 H0Z"/>
    </svg>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (r of [0, 1]; track r) {
        @for (p of parole; track p) { <span>{{ p }}</span><i class="stella"></i> }
      }
    </div>
  </div>

  <!-- SERVIZI -->
  <section class="servizi" id="servizi">
    <header class="intesta rivela">
      <p class="script">tutto in un'unica sede</p>
      <h2>Patenti, corsi e pratiche <em>per ogni mezzo.</em></h2>
      <p>Dall'auto alla barca, dal motorino al bus. Requisiti, costi e tempi di ogni corso sono <span class="dv">da verificare</span> con la segreteria.</p>
    </header>
    <div class="griglia">
      @for (s of servizi; track s.nome; let i = $index) {
        <article class="carta rivela" [style.--i]="i % 4" [attr.data-c]="i % 3">
          <div class="icona" aria-hidden="true"><svg viewBox="0 0 48 48"><use [attr.href]="'#' + s.icona"/></svg></div>
          @if (s.tag) { <span class="tag">{{ s.tag }}</span> }
          <h3>{{ s.nome }}</h3>
          <p>{{ s.testo }}</p>
        </article>
      }
    </div>
  </section>

  <!-- PERCORSO -->
  <section class="percorso" id="percorso">
    <header class="intesta rivela">
      <p class="script">dall'iscrizione all'esame</p>
      <h2>Quattro tappe, <em>un team</em> sempre al tuo fianco.</h2>
    </header>
    <div class="strada-wrap">
      <div class="strada" aria-hidden="true">
        <div class="mezzeria"></div>
        <svg class="auto" viewBox="0 0 60 100">
          <rect x="6" y="4" width="48" height="92" rx="18" fill="#ffe600" stroke="#1b2470" stroke-width="3"/>
          <rect x="13" y="24" width="34" height="18" rx="6" fill="#1b2470"/>
          <rect x="13" y="66" width="34" height="14" rx="5" fill="#1b2470" opacity=".85"/>
          <rect x="10" y="6" width="10" height="5" rx="2" fill="#fff"/><rect x="40" y="6" width="10" height="5" rx="2" fill="#fff"/>
          <rect x="22" y="47" width="16" height="14" rx="3" fill="#00a0e3"/>
        </svg>
      </div>
      <ol class="tappe">
        @for (t of tappe; track t.titolo; let i = $index) {
          <li class="tappa">
            <span class="cartello">{{ i + 1 }}</span>
            <div><h3>{{ t.titolo }}</h3><p>{{ t.testo }}</p></div>
          </li>
        }
      </ol>
    </div>
    <p class="traguardo rivela">“Il prossimo <em>potresti essere tu!</em>”</p>
  </section>

  <!-- OPPORTUNITA -->
  <section class="opportunita" id="opportunita">
    <header class="intesta chiara rivela">
      <p class="script">non solo patenti</p>
      <h2>Opportunità per chi <em>vuole partire</em> o cambiare strada.</h2>
    </header>
    <div class="opp-griglia">
      <article class="opp rivela">
        <div class="opp-foto"><img src="bonus.jpg" alt="Grafica Bonus Patente: il buono copre l'80% della spesa per il corso" loading="lazy" width="407" height="545"></div>
        <div class="opp-testo">
          <span class="grande"><span class="conta-s" data-to="80">80</span>%</span>
          <h3>Bonus Patente</h3>
          <p>Il buono copre l'80% della spesa per il corso. Ti aiutiamo a capire se ne hai diritto e a presentare la domanda. Requisiti e scadenze <span class="dv chiaro">da verificare</span>.</p>
        </div>
      </article>
      <article class="opp rivela" style="--i:1">
        <div class="opp-foto"><img src="atmlavoro.jpg" alt="Grafica ATM: diventa autista di bus con patenti D e CQC gratuite" loading="lazy" width="407" height="544"></div>
        <div class="opp-testo">
          <span class="grande">0 €</span>
          <h3>Patente D + CQC con ATM</h3>
          <p>In collaborazione con ATM, patenti D e CQC persone finanziate per chi vuole diventare autista di bus a Milano. Posti, selezione e condizioni <span class="dv chiaro">da verificare</span>.</p>
        </div>
      </article>
      <article class="opp rivela" style="--i:2">
        <div class="opp-foto"><img src="kbonline.jpg" alt="Grafica KB online: entra subito in KBonline" loading="lazy" width="403" height="545"></div>
        <div class="opp-testo">
          <span class="grande">KB</span>
          <h3>CAP KB anche online</h3>
          <p>Il certificato per guidare taxi e NCC: segui il corso comodamente da casa o da dove vuoi, e inizia a lavorare come conducente professionale.</p>
        </div>
      </article>
    </div>
  </section>

  <!-- PREMIO -->
  <section class="premio" aria-label="Riconoscimento Top Autoscuole 2027">
    <div class="premio-testo rivela">
      <svg class="medaglia" viewBox="0 0 200 200" aria-hidden="true">
        <circle class="m-anello" cx="100" cy="100" r="86"/>
        <circle cx="100" cy="100" r="70" fill="#ffe600"/>
        <text x="100" y="92" text-anchor="middle" class="m-top">TOP</text>
        <text x="100" y="118" text-anchor="middle" class="m-sub">AUTOSCUOLE</text>
        <text x="100" y="146" text-anchor="middle" class="m-anno">2027</text>
      </svg>
      <p class="script">un riconoscimento al nostro impegno</p>
      <h2>Tra le <em>Top Autoscuole 2027.</em></h2>
      <p>Selezionati dall'Istituto Tedesco Qualità e Finanza (ITQF) in collaborazione con Virgilio Motori, un premio che nasce dalla fiducia dei nostri allievi e dalla reputazione online. Grazie a tutti voi!</p>
    </div>
    <div class="premio-foto rivela" style="--i:1"><img src="top2027.jpg" alt="Grafica del riconoscimento Top Autoscuole 2027 ITQF" loading="lazy" width="403" height="542"></div>
  </section>

  <!-- FORMAZIONE -->
  <section class="formazione" id="formazione">
    <header class="intesta rivela">
      <p class="script">la tua sicurezza, il nostro impegno</p>
      <h2>Corsi e incontri <em>che fanno la differenza.</em></h2>
      <p>Organizziamo in sede corsi di primo soccorso con manichino e incontri sui rischi di alcol e guida, con attestato e in collaborazione con le realtà del territorio. Prossime date <span class="dv">da verificare</span>.</p>
    </header>
    <div class="eventi">
      <figure class="evento rivela"><img src="soccorso.jpg" alt="Locandina del corso di primo soccorso pratico con manichino" loading="lazy" width="407" height="546"><figcaption>Primo soccorso pratico</figcaption></figure>
      <figure class="evento rivela" style="--i:1"><img src="alcol.jpg" alt="Locandina dell'incontro Alcol e guida, un mix pericoloso" loading="lazy" width="407" height="546"><figcaption>Alcol e guida</figcaption></figure>
      <figure class="evento rivela" style="--i:2"><img src="guidasicura.jpg" alt="Locandina Guida sicura e responsabile" loading="lazy" width="407" height="542"><figcaption>Guida sicura e responsabile</figcaption></figure>
    </div>
  </section>

  <!-- GALLERIA -->
  <section class="galleria">
    <div class="gal-intesta rivela">
      <p class="script">#oseiboveseiout</p>
      <h2>Patenti conseguite, sorrisi e tanta strada fatta insieme.</h2>
      <p>Foto prese dal profilo Instagram, da sostituire con originali in alta risoluzione.</p>
    </div>
    <div class="binario">
      @for (f of foto; track f.src; let i = $index) {
        <figure class="scatto" [class.storto]="i % 2 === 1">
          <img [src]="f.src" [alt]="f.alt" loading="lazy">
          <figcaption>{{ f.didascalia }}</figcaption>
        </figure>
      }
    </div>
  </section>

  <!-- RINNOVO -->
  <section class="rinnovo">
    <div class="rinnovo-foto rivela"><img src="rinnovo.jpg" alt="Grafica: prima di partire, hai controllato la scadenza della patente?" loading="lazy" width="407" height="544"></div>
    <div class="rinnovo-testo rivela" style="--i:1">
      <p class="script">prima di partire…</p>
      <h2>Hai controllato la scadenza <em>della patente?</em></h2>
      <ul class="spunte">
        <li><b>Rinnovo rapido</b>, semplice e senza attese.</li>
        <li><b>Visite mediche</b> in sede ogni giorno, su prenotazione.</li>
        <li><b>Duplicati</b> e pratiche auto seguite dal nostro staff.</li>
      </ul>
      <a class="btn magnete" [href]="telHref">Prenota la visita · {{ tel }}</a>
    </div>
  </section>

  <!-- DOVE -->
  <section class="dove" id="dove">
    <div class="dove-testo rivela">
      <p class="script">passa in sede</p>
      <h2>P.zza IV Novembre 8,<br>Sant'Anastasia (NA)</h2>
      <dl>
        <div><dt>Telefono</dt><dd><a [href]="telHref">{{ tel }}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a [href]="waHref" target="_blank" rel="noopener">{{ wa }}</a></dd></div>
        <div><dt>Orari</dt><dd>9:00–13:00 · 16:00–20:00<br><small>giorni di apertura <span class="dv">da verificare</span></small></dd></div>
        <div><dt>Instagram</dt><dd><a [href]="ig" target="_blank" rel="noopener">&#64;autoscuolabove</a> · <a [href]="ig2" target="_blank" rel="noopener">&#64;marcoboveautoscuola</a></dd></div>
      </dl>
      <div class="azioni">
        <a class="btn magnete" [href]="maps" target="_blank" rel="noopener">Apri in Google Maps</a>
        <a class="btn vuoto magnete" [href]="telHref">Chiama</a>
      </div>
    </div>
    <div class="dove-foto rivela" style="--i:1">
      <img src="iscrizioni.jpg" alt="Locandina Iscrizioni aperte: due ragazzi in auto mostrano la patente" loading="lazy">
      <img class="secondo" src="iniziaqui.jpg" alt="Ragazzi felici con la patente appena presa" loading="lazy">
    </div>
  </section>
</main>

<footer class="piede">
  <img src="logo.png" alt="Autoscuola Bove" width="80" height="80">
  <p>Autoscuola Moto Nautica Bove srl · P.zza IV Novembre 8 · Sant'Anastasia (NA)</p>
  <p class="credito">Proposta di sito realizzata da <b>Framartech Cloud Solutions</b> (&#64;framartech). Foto e marchio appartengono ad Autoscuola Bove.</p>
</footer>

<a class="flottante magnete" [href]="waHref" target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp">
  <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg>
</a>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></symbol>
  <symbol id="i-auto" viewBox="0 0 48 48"><path d="M8 30l4-11c.6-1.7 2.2-3 4-3h16c1.8 0 3.4 1.3 4 3l4 11v8h-5v-3H13v3H8z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="15" cy="30" r="2.5" fill="currentColor"/><circle cx="33" cy="30" r="2.5" fill="currentColor"/><path d="M13 24h22" stroke="currentColor" stroke-width="3"/></symbol>
  <symbol id="i-moto" viewBox="0 0 48 48"><circle cx="11" cy="32" r="7" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="37" cy="32" r="7" fill="none" stroke="currentColor" stroke-width="3"/><path d="M11 32l8-12h10l8 12M24 20l-3-6h-5M29 20l4-6h5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-barca" viewBox="0 0 48 48"><path d="M6 30h36l-5 9H11z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M24 8v22M24 10l12 16H24" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M4 44c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2" fill="none" stroke="currentColor" stroke-width="2.5"/></symbol>
  <symbol id="i-bus" viewBox="0 0 48 48"><rect x="8" y="6" width="32" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 22h32M14 38v4M34 38v4" stroke="currentColor" stroke-width="3"/><circle cx="15" cy="30" r="2.5" fill="currentColor"/><circle cx="33" cy="30" r="2.5" fill="currentColor"/></symbol>
  <symbol id="i-taxi" viewBox="0 0 48 48"><path d="M18 10h12l2 6" fill="none" stroke="currentColor" stroke-width="3"/><path d="M8 32l4-10c.6-1.7 2.2-3 4-3h16c1.8 0 3.4 1.3 4 3l4 10v7h-5v-3H13v3H8z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="15" cy="31" r="2.5" fill="currentColor"/><circle cx="33" cy="31" r="2.5" fill="currentColor"/></symbol>
  <symbol id="i-punti" viewBox="0 0 48 48"><path d="M40 24a16 16 0 1 1-5-11.6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M36 6v8h-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="24" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">+</text></symbol>
  <symbol id="i-crono" viewBox="0 0 48 48"><rect x="6" y="12" width="36" height="24" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="17" cy="24" r="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M27 20h10M27 26h7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>
  <symbol id="i-rinnovo" viewBox="0 0 48 48"><rect x="6" y="11" width="36" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="16" cy="22" r="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M10 32c1-3 3.5-4 6-4s5 1 6 4M27 19h10M27 25h10M27 31h6" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/></symbol>
  <symbol id="i-azienda" viewBox="0 0 48 48"><path d="M8 40V16l12-7v31M20 40V20l20-6v26M4 40h40" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M26 24h3M33 22h3M26 31h3M33 30h3" stroke="currentColor" stroke-width="3"/></symbol>
  <symbol id="i-scudo" viewBox="0 0 48 48"><path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M17 24l5 5 9-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</svg>
`,
})
export class App implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef);
  private ctx?: gsap.Context;
  private mm?: gsap.MatchMedia;

  readonly tel = TEL;
  readonly telHref = TEL_HREF;
  readonly wa = WA;
  readonly waHref = WA_HREF;
  readonly maps = MAPS;
  readonly ig = IG;
  readonly ig2 = IG2;

  readonly gabbiani = [
    { x: 80, y: 60, s: 0.9 }, { x: 160, y: 110, s: 0.6 }, { x: 980, y: 40, s: 0.75 }, { x: 1060, y: 95, s: 0.5 }, { x: 640, y: 20, s: 0.45 },
  ];

  readonly parole = ['Auto', 'Moto', 'Nautica', 'CQC', 'CAP KB', 'Recupero punti', 'Cronotachigrafo', 'Rinnovi', 'Visite mediche'];

  readonly servizi: Servizio[] = [
    { nome: 'Patente auto', icona: 'i-auto', tag: 'B', testo: 'Teoria e guide con istruttori qualificati, percorsi personalizzati sui tuoi tempi.' },
    { nome: 'Patente moto', icona: 'i-moto', tag: 'AM · A1 · A2 · A', testo: 'Dal motorino alla moto di grossa cilindrata: corsi per ogni categoria.' },
    { nome: 'Patente nautica', icona: 'i-barca', tag: 'entro 12 miglia', testo: 'Sali a bordo: corso per la patente nautica a motore. Corso oltre 12 miglia da verificare.' },
    { nome: 'Patenti superiori e CQC', icona: 'i-bus', tag: 'C · D · CQC', testo: 'Per guidare camion e bus e lavorare nel trasporto di merci e persone.' },
    { nome: 'CAP KB', icona: 'i-taxi', tag: 'anche online', testo: 'Il certificato per taxi e NCC, con il corso KB online da seguire da casa.' },
    { nome: 'Recupero punti', icona: 'i-punti', testo: 'Corsi per recuperare i punti persi sulla patente. Calendario da verificare.' },
    { nome: 'Carta cronotachigrafo', icona: 'i-crono', testo: 'Richiesta e pratiche per la carta del conducente professionale.' },
    { nome: 'Rinnovi e duplicati', icona: 'i-rinnovo', tag: 'visite in sede', testo: 'Rinnovo rapido e visite mediche ogni giorno su prenotazione.' },
    { nome: 'Corsi per aziende e privati', icona: 'i-azienda', testo: 'Formazione per flotte, autisti e dipendenti, su misura per la tua azienda.' },
    { nome: 'Guida sicura', icona: 'i-scudo', testo: 'Incontri su alcol e guida e corsi di primo soccorso, con attestato.' },
  ];

  readonly tappe: Tappa[] = [
    { titolo: 'Iscriviti', testo: 'Passa in sede o scrivici su WhatsApp: ti spieghiamo documenti, costi e tempi.' },
    { titolo: 'Studia la teoria', testo: '9 corsi al giorno, in presenza e online: scegli l’orario che fa per te.' },
    { titolo: 'Fai pratica alla guida', testo: 'Lezioni con istruttori qualificati, fino a quando ti senti sicuro.' },
    { titolo: 'Supera l’esame', testo: 'Ti accompagniamo fino al giorno dell’esame. Poi, la strada è tua.' },
  ];

  readonly foto: Foto[] = [
    { src: 'pollice.jpg', alt: 'Ragazzo con i pollici in su', didascalia: 'Finalmente Bove!' },
    { src: 'am.jpg', alt: 'Due ragazzi dopo l’esame per la patente AM', didascalia: 'Patente AM conseguita' },
    { src: 'ragazza.jpg', alt: 'Ragazza sorridente con gli occhiali', didascalia: '#oseiboveseiout' },
    { src: 'gruppo.jpg', alt: 'Gruppo di ragazzi davanti alla sede d’esame', didascalia: 'Il prossimo sei tu' },
    { src: 'barca.jpg', alt: 'Babbo Natale e Mamma Natale alla guida di un motoscafo', didascalia: 'Natale in barca' },
    { src: 'natale.jpg', alt: 'Babbo Natale mostra una patente: questo Natale regala la patente', didascalia: 'Regala la patente' },
    { src: 'padel.jpg', alt: 'Giocatori di padel, sponsor Levante Grand Prix', didascalia: 'Insieme per lo sport' },
  ];

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(
        { anima: '(prefers-reduced-motion: no-preference)', largo: '(min-width: 900px)' },
        (c) => {
          const { anima, largo } = c.conditions as { anima: boolean; largo: boolean };
          if (!anima) return;

          // Ingresso hero
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.from('.titolo .w', { yPercent: 115, duration: 1.2, stagger: 0.1 })
            .from('.hero .occhiello, .hero .sotto, .hero .azioni, .numeri li', { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, '-=0.9')
            .from('.sole', { scale: 0.3, opacity: 0, duration: 2 }, 0)
            .from('.logo-grande', { scale: 0, rotate: -200, duration: 1.6, ease: 'back.out(1.5)' }, 0.2)
            .from('.timbro', { scale: 0.4, opacity: 0, duration: 1.4 }, 0.5)
            .from('.polaroid.uno', { x: -80, y: 60, rotate: -30, opacity: 0, duration: 1.3, ease: 'back.out(1.4)' }, 0.8)
            .from('.polaroid.due', { x: 80, y: 60, rotate: 30, opacity: 0, duration: 1.3, ease: 'back.out(1.4)' }, 0.95)
            .from('.mare .onda', { yPercent: 100, duration: 1.4, stagger: 0.12 }, 0.1);

          gsap.to('.timbro svg', { rotate: 360, duration: 26, repeat: -1, ease: 'none' });
          gsap.to('.logo-grande', { y: -10, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          gsap.to('.sole', { scale: 1.06, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          gsap.to('.o1', { x: -600, duration: 14, repeat: -1, ease: 'none' });
          gsap.to('.o2', { x: -600, duration: 10, repeat: -1, ease: 'none' });
          gsap.to('.o3', { x: -600, duration: 7, repeat: -1, ease: 'none' });

          // Gabbiani: volano e battono le ali
          root.querySelectorAll<SVGGElement>('.gabbiano').forEach((g, i) => {
            gsap.to(g.querySelector('.ala'), { scaleY: 0.45, transformOrigin: '50% 60%', duration: 0.35 + i * 0.05, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            gsap.to(g, { x: `+=${40 + i * 12}`, y: `-=${10 + i * 4}`, duration: 4 + i, yoyo: true, repeat: -1, ease: 'sine.inOut' });
          });

          // Contatori
          root.querySelectorAll<HTMLElement>('.conta').forEach((el) => {
            const to = Number(el.dataset['to']);
            const o = { v: to > 1000 ? 1990 : 0 };
            gsap.to(o, { v: to, duration: 2.2, delay: 0.9, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) });
          });
          root.querySelectorAll<HTMLElement>('.conta-s').forEach((el) => {
            const o = { v: 0 };
            gsap.to(o, { v: Number(el.dataset['to']), duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' },
              onUpdate: () => (el.textContent = String(Math.round(o.v))) });
          });

          // Parallasse hero
          const sth = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
          gsap.to('.polaroid.uno', { yPercent: -35, rotate: -2, ease: 'none', scrollTrigger: sth });
          gsap.to('.polaroid.due', { yPercent: -60, rotate: 3, ease: 'none', scrollTrigger: sth });
          gsap.to('.sole', { yPercent: 40, ease: 'none', scrollTrigger: sth });
          gsap.to('.gabbiani', { yPercent: -60, ease: 'none', scrollTrigger: sth });

          // Reveal allo scroll
          gsap.utils.toArray<HTMLElement>('.rivela').forEach((el) => {
            gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
              delay: (Number(getComputedStyle(el).getPropertyValue('--i')) || 0) * 0.1,
              scrollTrigger: { trigger: el, start: 'top 88%' } });
          });
          gsap.utils.toArray<HTMLElement>('.carta .icona').forEach((el) => {
            gsap.from(el, { rotate: -90, scale: 0.3, duration: 1.2, ease: 'back.out(2)', scrollTrigger: { trigger: el, start: 'top 90%' } });
          });

          // Auto che percorre la strada e accende le tappe
          gsap.fromTo('.auto', { top: '0%' }, { top: '100%', yPercent: -100, ease: 'none',
            scrollTrigger: { trigger: '.strada-wrap', start: 'top 65%', end: 'bottom 55%', scrub: 0.6 } });
          gsap.to('.mezzeria', { backgroundPositionY: '-400px', ease: 'none',
            scrollTrigger: { trigger: '.strada-wrap', start: 'top bottom', end: 'bottom top', scrub: true } });
          gsap.utils.toArray<HTMLElement>('.tappa').forEach((el) => {
            gsap.from(el, { x: 60, opacity: 0.15, duration: 0.8, ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 62%', toggleActions: 'play none none reverse',
                onEnter: () => el.classList.add('attiva'), onLeaveBack: () => el.classList.remove('attiva') } });
          });

          // Medaglia
          const anello = root.querySelector<SVGCircleElement>('.m-anello')!;
          const la = anello.getTotalLength();
          gsap.set(anello, { strokeDasharray: la, strokeDashoffset: la });
          gsap.timeline({ scrollTrigger: { trigger: '.premio', start: 'top 70%' } })
            .to(anello, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
            .from('.medaglia text', { scale: 0, transformOrigin: '50% 50%', stagger: 0.15, duration: 0.7, ease: 'back.out(2)' }, 0.6)
            .to('.medaglia', { rotate: 8, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' });

          // Galleria orizzontale (solo schermi larghi)
          if (largo) {
            const binario = root.querySelector<HTMLElement>('.binario')!;
            const dist = () => binario.scrollWidth - window.innerWidth + 64;
            gsap.to(binario, { x: () => -dist(), ease: 'none',
              scrollTrigger: { trigger: '.galleria', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true } });
          } else {
            gsap.utils.toArray<HTMLElement>('.scatto').forEach((el) =>
              gsap.from(el, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 90%' } }));
          }

          // Pulsanti magnetici (solo puntatore fine)
          const offs: (() => void)[] = [];
          if (matchMedia('(pointer: fine)').matches) {
            root.querySelectorAll<HTMLElement>('.magnete').forEach((b) => {
              const mv = (e: PointerEvent) => {
                const r = b.getBoundingClientRect();
                gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
              };
              const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
              b.addEventListener('pointermove', mv);
              b.addEventListener('pointerleave', lv);
              offs.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
            });
          }
          return () => offs.forEach((f) => f());
        },
      );
    }, root);
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
    this.ctx?.revert();
  }
}
