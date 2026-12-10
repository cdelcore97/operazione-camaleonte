/* =====================================================================
   Cifratura delle utenze – NON serve modificare questo file.

   Come funziona:
   - lo username non viene salvato in chiaro: si salva solo una sua
     "impronta" (hash SHA-256), da cui non si può risalire al nome;
   - nome, messaggio, immagine e crucipuzzle assegnato vengono cifrati con AES-256, usando una chiave
     ricavata dalla password (PBKDF2, 200.000 passaggi);
   - la password non viene salvata da nessuna parte.
   Senza la password giusta il messaggio non si può leggere.

   Serve una connessione HTTPS (GitHub Pages va benissimo).
   ===================================================================== */

var CRIPTO = (function () {
  var ITERAZIONI = 200000;
  var enc = new TextEncoder();
  var dec = new TextDecoder();

  function inBase64(buffer) {
    var bytes = new Uint8Array(buffer), s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function daBase64(testo) {
    var s = atob(testo), bytes = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
    return bytes;
  }
  function inEsadecimale(buffer) {
    var bytes = new Uint8Array(buffer), s = "";
    for (var i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, "0");
    return s;
  }

  function disponibile() {
    return !!(window.crypto && window.crypto.subtle && window.TextEncoder);
  }

  function normalizza(username) {
    return String(username).trim().toLowerCase();
  }

  async function impronta(username) {
    var h = await crypto.subtle.digest("SHA-256", enc.encode("operazione-camaleonte:" + normalizza(username)));
    return inEsadecimale(h);
  }

  async function chiave(password, sale) {
    var base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: sale, iterations: ITERAZIONI, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  // Crea la voce cifrata da incollare in utenti.js
  async function cifra(username, password, nome, messaggio, immagine, cruci) {
    var sale = crypto.getRandomValues(new Uint8Array(16));
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var k = await chiave(password, sale);
    var contenuto = JSON.stringify({ username: normalizza(username), nome: nome, messaggio: messaggio, immagine: immagine || "", cruci: cruci || "" });
    var cifrato = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, k, enc.encode(contenuto));
    return {
      id: await impronta(username),
      sale: inBase64(sale),
      iv: inBase64(iv),
      dati: inBase64(cifrato)
    };
  }

  // Prova ad aprire una voce: restituisce {username, nome, messaggio, immagine} oppure null
  async function decifra(voce, password) {
    try {
      var k = await chiave(password, daBase64(voce.sale));
      var chiaro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: daBase64(voce.iv) }, k, daBase64(voce.dati));
      return JSON.parse(dec.decode(chiaro));
    } catch (e) {
      return null; // password sbagliata
    }
  }

  // Cerca l'utente in UTENTI e prova la password
  async function accedi(elenco, username, password) {
    var id = await impronta(username);
    for (var i = 0; i < elenco.length; i++) {
      if (elenco[i].id === id) {
        var dati = await decifra(elenco[i], password);
        if (dati) return dati;
      }
    }
    return null;
  }

  return { disponibile: disponibile, cifra: cifra, decifra: decifra, accedi: accedi };
})();
