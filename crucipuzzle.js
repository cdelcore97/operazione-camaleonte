/* =====================================================================
   Crucipuzzle interattivo – NON serve modificare questo file.
   La pagina dell'agente chiama  avviaCrucipuzzle(agente, contenitore)
   e il gioco compare dentro il contenitore.
   ===================================================================== */

function avviaCrucipuzzle(agente, contenitore) {
  var codice = String(agente.cruci || "").trim();
  var dati = (typeof CRUCIPUZZLE !== "undefined") ? CRUCIPUZZLE[codice] : null;
  if (!dati) { contenitore.hidden = true; return; }

  var regole = {
    "Semplice": "Parole solo da sinistra a destra e dall'alto in basso.",
    "Medio": "Parole da sinistra a destra, dall'alto in basso e anche in diagonale.",
    "Difficile": "Parole anche al contrario: da destra a sinistra e dal basso in alto. Niente diagonali."
  };
  var frecce = { "0,1": "→", "1,0": "↓", "1,1": "↘", "-1,1": "↗", "0,-1": "←", "-1,0": "↑" };

  contenitore.innerHTML =
    '<div class="intest"><span class="etich">CRUCIPUZZLE · PROVA DI ADDESTRAMENTO</span>' +
    '<span class="tempo" data-k="tempo">00:00</span></div>' +
    '<h2 data-k="titolo"></h2>' +
    '<p class="info" data-k="info"></p>' +
    '<div class="cruci-area">' +
      '<div class="riquadro griglia-wrap"><div class="cruci-griglia" data-k="griglia"></div></div>' +
      '<div class="cruci-lato">' +
        '<div class="riquadro elenco-parole"><div class="t">PAROLE DA TROVARE</div>' +
        '<ul data-k="parole"></ul><div class="contatore" data-k="contatore"></div>' +
        '<div class="direzioni" data-k="direzioni"></div></div>' +
        '<p class="aiuto">Tocca la <b>prima</b> e poi l\'<b>ultima</b> lettera di una parola, oppure trascina il dito sopra la parola.</p>' +
      '</div>' +
    '</div>' +
    '<div class="riquadro finale" data-k="finale">' +
      '<p>Tutte le parole trovate! Le lettere rimaste libere ora sono <b style="color:var(--rosso)">rosse</b>: ' +
      'leggetele in ordine, da sinistra a destra e dall\'alto in basso, e scoprirete una frase famosa dei film di spionaggio.<br>' +
      '<b>Scrivete la frase segreta e imparatela a memoria: vi verrà chiesta!</b></p>' +
      '<input type="text" data-k="risposta" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Frase segreta">' +
      '<br><button class="bottone" data-k="verifica" type="button">Verifica</button>' +
      '<p class="messaggio-finale" data-k="esito" role="status"></p>' +
    '</div>' +
    '<button class="bottone secondario cruci-ricomincia" data-k="ricomincia" type="button" hidden>Ricomincia il crucipuzzle</button>';

  function el(k) { return contenitore.querySelector('[data-k="' + k + '"]'); }

  el("titolo").textContent = dati.titolo;
  el("info").innerHTML = "Livello <b>" + dati.livello + "</b> · " + regole[dati.livello];
  el("direzioni").textContent = dati.direzioni.map(function (d) { return frecce[d.join(",")]; }).join(" ");

  var R = dati.griglia.length, C = dati.griglia[0].length;
  var chiaveSalvataggio = "cruci:" + (agente.username || "") + ":" + codice;
  var trovate = {}, inizio = null, trascinando = false, mosso = false, celle = [], avvio = Date.now();

  try {
    var salvato = JSON.parse(localStorage.getItem(chiaveSalvataggio) || "null");
    if (salvato && salvato.trovate) { trovate = salvato.trovate; avvio = salvato.avvio || avvio; }
  } catch (e) {}

  function salva() {
    try { localStorage.setItem(chiaveSalvataggio, JSON.stringify({ trovate: trovate, avvio: avvio })); } catch (e) {}
  }

  // ---------- griglia ----------
  var griglia = el("griglia");
  var spazio = Math.min(window.innerWidth - 60, 520);
  var lato = Math.max(24, Math.min(44, Math.floor(spazio / C) - 2));
  griglia.style.setProperty("--lato", lato + "px");
  griglia.style.gridTemplateColumns = "repeat(" + C + ", " + lato + "px)";
  for (var r = 0; r < R; r++) {
    celle.push([]);
    for (var c = 0; c < C; c++) {
      var d = document.createElement("div");
      d.className = "cella";
      d.textContent = dati.griglia[r][c];
      d.dataset.r = r; d.dataset.c = c;
      griglia.appendChild(d);
      celle[r].push(d);
    }
  }

  var voci = {};
  dati.parole.forEach(function (p) {
    var li = document.createElement("li");
    li.textContent = p;
    el("parole").appendChild(li);
    voci[p] = li;
  });

  // ---------- selezione ----------
  function segmento(a, b) {
    var dr = b[0] - a[0], dc = b[1] - a[1];
    var n = Math.max(Math.abs(dr), Math.abs(dc));
    if (n === 0) return null;
    if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
    var sr = Math.sign(dr), sc = Math.sign(dc), out = [];
    for (var i = 0; i <= n; i++) out.push([a[0] + sr * i, a[1] + sc * i]);
    return { celle: out, dir: [sr, sc] };
  }
  function ammessa(dir) {
    return dati.direzioni.some(function (d) { return d[0] === dir[0] && d[1] === dir[1]; });
  }
  function prova(a, b) {
    var s = segmento(a, b);
    if (!s) return false;
    var testo = s.celle.map(function (x) { return dati.griglia[x[0]][x[1]]; }).join("");
    var rovescio = testo.split("").reverse().join("");
    for (var i = 0; i < dati.parole.length; i++) {
      var p = dati.parole[i];
      if (trovate[p]) continue;
      if ((testo === p && ammessa(s.dir)) || (rovescio === p && ammessa([-s.dir[0], -s.dir[1]]))) {
        trovate[p] = s.celle;
        salva();
        return true;
      }
    }
    return false;
  }
  function pulisci() {
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) celle[r][c].classList.remove("inizio", "selezione", "errore");
  }
  function mostra(a, b) {
    pulisci();
    celle[a[0]][a[1]].classList.add("inizio");
    if (!b) return;
    var s = segmento(a, b);
    if (s) s.celle.forEach(function (x) { celle[x[0]][x[1]].classList.add("selezione"); });
  }
  function errore(a, b) {
    var s = segmento(a, b);
    (s ? s.celle : [a, b]).forEach(function (x) { celle[x[0]][x[1]].classList.add("errore"); });
    setTimeout(pulisci, 350);
  }
  // Quando l'ultima parola viene trovata, porta alla casella della frase
  // (sui telefoni si apre anche la tastiera, perché succede durante il tocco).
  var eraFinito = null, focusInSospeso = false;
  function vaiAllaRisposta() {
    var campo = el("risposta");
    try { campo.focus({ preventScroll: true }); } catch (e) { campo.focus(); }
    var scorri = function () { el("finale").scrollIntoView({ behavior: "smooth", block: "center" }); };
    scorri();
    setTimeout(scorri, 400); // di nuovo, dopo che la tastiera ha ridotto lo schermo
  }
  function aggiorna() {
    var coperte = {};
    Object.keys(trovate).forEach(function (p) {
      trovate[p].forEach(function (x) { coperte[x[0] + "," + x[1]] = true; });
      if (voci[p]) voci[p].classList.add("ok");
    });
    var finito = dati.parole.every(function (p) { return trovate[p]; });
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var k = r + "," + c;
      celle[r][c].classList.toggle("trovata", !!coperte[k]);
      celle[r][c].classList.toggle("libera", finito && !coperte[k]);
    }
    el("contatore").textContent = "Trovate: " + Object.keys(trovate).length + " / " + dati.parole.length;
    el("finale").classList.toggle("visibile", finito);
    if (finito && eraFinito === false) { vaiAllaRisposta(); focusInSospeso = true; }
    eraFinito = finito;
    el("ricomincia").hidden = Object.keys(trovate).length === 0;
    return coperte;
  }
  function cellaDa(e) {
    var t = document.elementFromPoint(e.clientX, e.clientY);
    if (!t || !t.classList.contains("cella") || !griglia.contains(t)) return null;
    return [Number(t.dataset.r), Number(t.dataset.c)];
  }

  griglia.addEventListener("pointerdown", function (e) {
    var x = cellaDa(e);
    if (!x) return;
    e.preventDefault();
    if (inizio && (inizio[0] !== x[0] || inizio[1] !== x[1])) {
      var a = inizio; inizio = null;
      if (prova(a, x)) { pulisci(); aggiorna(); } else { pulisci(); errore(a, x); }
      return;
    }
    inizio = x; trascinando = true; mosso = false;
    mostra(x, null);
  });
  // Alcuni telefoni aprono la tastiera solo alla fine del tocco: si riprova lì.
  function riprovaFocus() {
    if (!focusInSospeso) return;
    focusInSospeso = false;
    el("risposta").focus({ preventScroll: true });
  }
  griglia.addEventListener("touchend", riprovaFocus);
  griglia.addEventListener("click", riprovaFocus);
  griglia.addEventListener("pointermove", function (e) {
    if (!trascinando || !inizio) return;
    var x = cellaDa(e);
    if (!x) return;
    if (x[0] !== inizio[0] || x[1] !== inizio[1]) mosso = true;
    mostra(inizio, x);
  });
  window.addEventListener("pointerup", function (e) {
    if (!trascinando) return;
    trascinando = false;
    if (!mosso || !inizio) return;
    var x = cellaDa(e), a = inizio;
    inizio = null;
    if (x && prova(a, x)) { pulisci(); aggiorna(); riprovaFocus(); }
    else if (x) { pulisci(); errore(a, x); }
    else pulisci();
  });

  el("verifica").addEventListener("click", function () {
    var coperte = aggiorna(), frase = "";
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++)
      if (!coperte[r + "," + c]) frase += dati.griglia[r][c];
    var v = el("risposta").value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toUpperCase().replace(/[^A-Z]/g, "");
    var esito = el("esito");
    if (v && v === frase.toUpperCase()) { esito.className = "messaggio-finale ok"; esito.textContent = "FRASE CORRETTA. ORA MEMORIZZATELA!"; }
    else { esito.className = "messaggio-finale no"; esito.textContent = "NON TORNA. RILEGGETE LE LETTERE ROSSE!"; }
  });

  el("ricomincia").addEventListener("click", function () {
    if (!window.confirm("Ricominciare da capo il crucipuzzle?")) return;
    trovate = {}; avvio = Date.now(); salva();
    Object.keys(voci).forEach(function (p) { voci[p].classList.remove("ok"); });
    el("risposta").value = ""; el("esito").textContent = "";
    aggiorna();
  });

  function tempo() {
    var s = Math.floor((Date.now() - avvio) / 1000), m = Math.floor(s / 60);
    el("tempo").textContent = (m < 10 ? "0" : "") + m + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
  }
  tempo();
  setInterval(tempo, 1000);

  contenitore.hidden = false;
  aggiorna();
}
