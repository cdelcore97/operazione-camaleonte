/* =====================================================================
   ELENCO DEGLI AGENTI (versione cifrata)

   Qui non ci sono né username né password né messaggi in chiaro:
   ogni agente è un blocco cifrato, leggibile solo con la sua password.

   PER AGGIUNGERE UN AGENTE
   1. Apri la pagina genera.html del sito (es. https://tuonome.github.io/operazione-camaleonte/genera.html).
   2. Scrivi username, password, nome e messaggio, poi premi "Genera blocco" e "Copia".
   3. Incolla il blocco qui sotto, subito prima della riga  ];
   4. Salva il file (su GitHub: "Commit changes").

   PER TOGLIERE UN AGENTE: cancella il suo blocco intero, da { a },
   PER CAMBIARE MESSAGGIO O PASSWORD: cancella il blocco e generane uno nuovo.

   La riga che inizia con // è solo un promemoria per te: puoi cambiarla o toglierla.
   Ogni blocco deve finire con una virgola.

   Consiglio: usa password non banali (almeno 8 caratteri, con numeri),
   così nessuno può indovinarle per tentativi.
   ===================================================================== */

var UTENTI = [

  // Agente 001
  {
    id: "ee9008b0466a9c5089580171fa8f7357bd1de71d8937bad0422528f88de98def",
    sale: "OddgUWrCdSaP6qKVLFJ3eQ==",
    iv: "E1MciuftZNZ9Hfl2",
    dati: "LcaFe60Ox9sp+kEEN5C9I1d+LfSw8dURfVxrfNos9sgY5kpHhUv22trWzcNR7Sv9i4mgptCPhKECHclSJUHWkWjUrrHSWLKBNiPSsh/dPSwWU6s2NpIm+tR0cFHPGojXqjL7C5c87g99eVGoEPOLXNzlUAVXBwS+br7cMc9WLeZGn3GflZRTPN/kvAyngfYfejuwSv64wy0u1XHJ1WtdPPvoBhXJB8cTwBZ4GKPgliZ/BfdLX+Z+w+igWY1nYxUPVQv8NS0Q5pWHdOD5I1hxRDXvn0x1GlRnqSOnMRBR2rt26kZ6nPKgopJvUZr3ppDqjkphxFACHS+SphE8"
  },

  // Agente Colomba
  {
    id: "4935fedcc4e4ab95c317a09f297a1e2ea31fcf02fd08a39d04d0382cc987451d",
    sale: "TVZDvOSeSWGxYa6GITQ9SA==",
    iv: "6ZPflKqRakZu98o2",
    dati: "i9BhF24JV3qTlYD7IxUi83xs0dqckeeWopYN4bS4RAzF47zSEvBTU808sN7mV5rdbiRlVYQrwLmmmkzclHLrKfUgGc78MOhcIX+iIywhft6/4t/dl4C7CoEbCP2Rv6xppxBHrw8LAC51gCAEzQ5rwi5Phi01s7SkEzNqERbLJHOS0jJQSNsXYzAEiXp01ogVDoiILpa7p5g1QCL4VZkKQhfuZkV9LCDr+frCqjaRSb3KWYSlEnTtxIq5EYsN0t63qTGfpxs8WcDWQs18zY/4yjMIZA=="
  },

];
