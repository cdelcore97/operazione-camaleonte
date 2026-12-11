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

     // Agente N. (crucipuzzle: difficili-11)
  {
    id: "ca60c615167b1be0214056d1b1e9af99380b74acab39af3f3a6b10c528429db2",
    sale: "I0dGf7YA6Vn+ybgtjpxZFw==",
    iv: "ZpDbU1wIOd913Rvb",
    dati: "pGOjlMa9ALm+v+x/9sYnUEQLL0TwL2Xn8dW/ssmoHaLxajUiUkoDf+ENp7L/svxF08PEEePEco/eMI3527hwaR3LeAHcHtDfZx9URf0nt3bmYXnRHksS82XtPJmd64qxgi15g0HNb/6q5xuSt9XipRIbTcOw5ltueRSPlBqfb+iQm6RYKL/+wqECm8+UeT1cGjonGjDypEQ9bvBVpDWeBsD113jV09o4KyoUoxLR2c2EduzNtUgYqP5BCeghGG366IhXniFBd91O1N/g1KvsnDYsd8L50r4CRCYHN9o+C8uLAXzv5BUWFxANq+gk3TqnYN+pO7emiOqOa41GXAk="
  },

     // Agente M. (crucipuzzle: difficili-10)
  {
    id: "8151f53af70e167733a46538d5fbd58466d86a480369ae027d934c1dc8ff7b1b",
    sale: "Yfr4o2rWUMGZHRhQbRT8hA==",
    iv: "wSdPQE0goQtYWd0U",
    dati: "8wulgWmIt5u6sJ0KEQwWttJmOAATHyyGsk5ZS/PjL1Qzq3vIKM5mxsiVdivPcvGEfbFKeOQRFZRHAUUEO1gAENcSkS4d0C4gg9aRhcBSOqQ+mgb2r2oq3VQecNE2xeCe61RgNwqgRBnAPIVqCxXL5tvLWHy6oPaAmAJjb4YL4aca8PZ9NL2SResfBASZnUot1YX44g8Trs0Z1LhjGAlZ1ZgJTwFkMyXbcZiZ9vLcGfNhf91r9T55+N3C8KyQsH1VoL8RqxnygYXK0F6I6JdTBJQgv2lgNGHtfAt/PnA/Z9IKy+9MfRr7DQWzCNsOTWse5ZuSBOKgbfbAOfmR"
  },

     // Agente Y. (crucipuzzle: difficili-9)
  {
    id: "97abc0888e3cb9521e602fdad6a68dab6502b48fdce8482349741f7e7a8f1413",
    sale: "27YSn9Eb6kp3TeeiYgTZOg==",
    iv: "Ye/uno8ZvtA7PXKY",
    dati: "+GRDOH+pfR1d0iEKMwkiqmODm7L8Q77yDo6V/1WN0bV4UgFYZDj/jhNlB8cHe83halNgAxMQWbu4e2fKuNXC8casbYtu3qbijNHGJS82OjGk9NrPjtkGSxP6uNTUPTcQ1uwkAGkcWSdsa8TcmNVE8424mQDb44yrjDVvUdnAlYY9qqo4rwNaIH/nbKhif5px75H5qT6HPW+OSaNV++PIxPvAjJ/5xJUuwBxw5hpwXnfZCOKzVW2PIMQ9oD/DbaCDE8QqZu/L2ZjwTJ+Y+Zd0EL3w3mQGC6a0lBz6E52OSI4VScdd/c/0g+CeLfd0zpJ6Sy1MqH4dsDktSCA="
  },

     // Agente E. (crucipuzzle: difficili-1)
  {
    id: "bc860967a24072f04ea03cda728a37e3ae69b0bd7173dc5ef704f48a39b6e14e",
    sale: "D5a+540KW5J7mRsgkjb/qQ==",
    iv: "IzsCqMW496MQkpWl",
    dati: "p3wUZ1YJSpHSxiX0v5RZsBONa+V8qKTM250SJF51yzvHMip5wdw6bqbi9ZGmYlGrGkkgGL1ZxcJF3J8oRZKdQscvXvqYEPIH14cYlsCcex0TJeRzULtvd9o5v9s9s0Zw3Evbp0/NppLOiuOLYFkDJlf8RJKC43gqP+OHaDmrn3amXir8DQ5wS2caoUZIqZWAYif/Q4csJkxURoLBjsvFBvT3NKCtKTn6ADYjHAuqkmALd8rfU2MuYO9mR2B5hqJeLrosLlAklSmhikVedfNDQgWuFrkNSxzf+ycTKIgm55jcTX5y0a7srWfQBYFkgczJjP1FvTRLLSzKlrw="
  },



];
