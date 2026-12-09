/* =====================================================================
   ELENCO DEGLI AGENTI (versione cifrata)

   Qui non ci sono né username né password né messaggi in chiaro:
   ogni agente è un blocco cifrato, leggibile solo con la sua password.

   PER AGGIUNGERE UN AGENTE
   1. Apri la pagina genera.html del sito (es. https://tuonome.github.io/operazione-camaleonte/genera.html).
   2. Scrivi username, password, nome, messaggio e, se vuoi, il nome di
      un'immagine della cartella "immagini". Poi premi "Genera blocco" e "Copia".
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
    sale: "Pvr/m+5i0vQGgX5gZ637/g==",
    iv: "smHQJtWIoC5iZ4Vk",
    dati: "4e+5SKew9oCN9nlwPggpXE6PzVS2RkDPhEcLCjdxdTzn+S4lam7slLa5jNyTJl5vMOH0wte4xTQuxizVXWkmpc8vUAuM4URMUwIPShscRGUuuc4tNtjOY6+RVtd5yiQ5KQGKtKwyZPRmgSoOlzOhm7oZg0fafMfB1bYY8BLcqrHxVca4ZMaH6REkhCa1eIJW38H/cpVWYDeY9XX13LPBfsOynhegrjmpuqgYf1MrSt9iYSpq7Kf4rtcjQb+LrnnEvL3N/iS8w+neJlXefkZbnAFI3q+UvOGtczfh7nU2vI4zGhuT5lULoJDcF8bZvP5Sa2+fD/DKYe3OynXyX4VnTFbH5kAzLw93JYE="
  },

  // Agente Colomba (immagine: esempio.jpg)
  {
    id: "4935fedcc4e4ab95c317a09f297a1e2ea31fcf02fd08a39d04d0382cc987451d",
    sale: "mgI0IDkJKB/R5u5NqSRbbw==",
    iv: "9bDDI4wTB6oaxG+g",
    dati: "9IXmx/XS0aL9vN//XjDNjLaJ9gQm2/7inKB6K9NRPgLishMHnOFBj1rIj9ZVorZOCr8H8APXnmBnl8yjHZnxJa3aSGxm1DQBVdrbCfww0OVYLGYbriIv/cAhS49XQAxJyoW/OadSHG4w8H+kgBkh7U6DXUHVr2/sirfisKHVmfSdp0FlZ9Fu4wbK3HIEmL4VCEVTaxvAztw2cl6m0YdV3eEXVewkgJPCwq5Ajle07Wia+8bNKTT41wePz2JzymKFGQB8rfirlFVyp7tPPeLDdydpBLO4kZxqrlG0S0a5OXS+Ia+HMehDhN2itw=="
  },

];
