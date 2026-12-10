/* =====================================================================
   ELENCO DEGLI AGENTI (versione cifrata)

   Qui non ci sono né username né password né messaggi in chiaro:
   ogni agente è un blocco cifrato, leggibile solo con la sua password.

   PER AGGIUNGERE UN AGENTE
   1. Apri la pagina genera.html del sito (es. https://tuonome.github.io/operazione-camaleonte/genera.html).
   2. Scrivi username, password, nome, messaggio e, se vuoi, il nome di
      un'immagine della cartella "immagini" e il crucipuzzle assegnato. Poi premi "Genera blocco" e "Copia".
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

  // Agente 001 (crucipuzzle: semplici-1)
  {
    id: "ee9008b0466a9c5089580171fa8f7357bd1de71d8937bad0422528f88de98def",
    sale: "F3lYx4IHtIpxPW0jMFoyeQ==",
    iv: "VaYyWKWfMDXzbxda",
    dati: "CgBsymJLtTiPWx6Uso68MfCvLNPI3tLe0bZOTKIKRckpcIflgciYoz8ksv6X2n0PDpEAtbLmotQUg/gMOqMhRv8cnzu4aN48+MjaWdiZDDBhg8rXqmESFtYeqp3oB+e6Kwz8EE4ZQ3LglrtUfNrqbOC9sAInXPliBHNFwkP4qNLIwq2WWwY/HVf+2rfyvb02il8UXGDZQ2zgPbfwr6BPasD0FOo0n4FecPu32Vd3oazJAE4XNc9qm/xnlqMyhm3uvUfOfjgkb6Fp8gKcF5IUfevx5eGoo8hpAG7nq63wsxpFvPOgALkdpUuNEMjzAnVeDb7oPUSuawzPqDeNhuadI9v9yBgpod+seqfUxrfpSxawIAp3QSw="
  },

  // Agente Colomba (immagine: esempio.jpg) (crucipuzzle: difficili-11)
  {
    id: "4935fedcc4e4ab95c317a09f297a1e2ea31fcf02fd08a39d04d0382cc987451d",
    sale: "GzEJ5bJqQss3z4EhCIJwMA==",
    iv: "QyF90CLJhewof9q/",
    dati: "xDXv8qq+r82yZv/0MTCmbntmRDRTYC6Pep0u/1n5Js5yQ3quLowDlQvBcY3HiDOabeBm6SAeA4Rlvi/mtffRXVA6Ljqh+9XBnpseTmXooBQXxvYRwbv2fJVi/lTbZk7wRQC2yk1klXIbb9qtIwUm8Hf1oAJkbuoMKhX+TQ3jIFR3I+F1klFVq5cK2jdxsCNJ40Ak9VUFXOaEmbONwrHxQ9pt1V/f3Aj9L6kmRr/aW+hJy5UbVjAYxQy3Nczjb9UCWseQ7BfsseSi8RtoKji+XxPvSKBJRB3ab9yVgs7yB9pxXcUfSQPeDvDKEwt+fqp0dGJ+oDrD90EU3Nx9MqNMFk6D"
  },

  // Agente A. (crucipuzzle: difficili-12)
  {
    id: "dd28ced600637b15b2d19c0b63d39e03996be7ac856c43b60865fa4d4c2f49f4",
    sale: "Q+WV1/g0uCddRe7frWUsrw==",
    iv: "bVBSx5381gSjXWwS",
    dati: "iSFchygQY7Pg3Xi04NklBVUK/H0PGiPZMf/cwApg55Vj40ZgcXmEotg21KWbt+JRl+PNmPm3ObrHbB1TTMlM/LdgeePikrrSZlPVeYIY+e1thrHXQDKahrTcM0WrScEDA0PqgqBYNWwe8niS/YB5Nh5xtVt/3hPzcqdremQVDp31wyiSQSFEaviZpfQAtqqwAsHh8LEmIcmGhfOvORc3zn/j6LGMXF0eInZyQvrIiyr1XzoDSSiZDfrYXAI18WxpKwEmzI3uI/0pijm9UYsLI/ruUX4ckRkeqesJ6WR+O6SVs6qrwhfekSRo9BSXV74K/275Ts35kkfvyB7pNA=="
  },
     
   // Agente A. (crucipuzzle: medi-11)
  {
    id: "aee2ec12f04696e01466d06e2d69b7e1d6153d3bb562e3d2e0a12332173cd3a2",
    sale: "AhrOPv4dXrLVG9AovVb3Mw==",
    iv: "ueCEkAh92X020Uq0",
    dati: "4UaBJhiQ58kwdv6xKwl2va5UJgstH5/g03AtQyGs+rdQeQVPJOmz93bc4F/aSEbDA7AnRsy5YzBXMjlhR5fu9AXVoDQnRoElrY4HlQOO9zD4tzsY2o5/ro3xE7Jf6S4isNhT/RQOmwxjTrs+uXM+yyxHlUvnZ6uu17OQpiwvalmFH5M8DFDFWzQUpA96VmD8ytYcIKHoePFsaOFhnMBNH5HS1FoqTnF4pPqL7XGVVSiY8IpUX3xFJsZcZyb2l6T1ZSz5fTHHrbDRO/NfzFyOJsY8dKxg34lD3I0azV4DTq/2Wnx3x+sPmQd6aJo0X2QbvfNvkpwSXjUPfg=="
  },


];
