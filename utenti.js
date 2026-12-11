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
   
     // Agente K. (crucipuzzle: medi-9)
  {
    id: "c26879f33ef7a56fbdb2fc8d8c8e2122518be732a19ea6ca7a02d57389b4f5fb",
    sale: "xWKGNNKh530hbDwriDngPw==",
    iv: "odQujUbmtFvXjUK2",
    dati: "IoBzLwccWhuQ6TvpNGXdY+d/TlqqJWYszTXA2rxOFa9F7fTv9fOPlzr6IWCHgC98MU18+EztBqrGnQ5/SYeE2P6Z/XP3eFooALuWm1RlVdbuX8kwLnmk+nAMriBw1hWBIl4QOokFvKbj/fjSq1dVtimukqWUF692pqZzoBHUbL8wMsV2N57X8mizSorYe9/vw9m2DoCpTBDHCSlKB7EKGcsC5SfK3sGzqcrl67xOIxFq+WaXYXwsf4QhQRf9Do4bqW/zZsE5/WmeDfoTrRzrEjWMjw5SAsUbTy+I2mSVhyS9dtUELo9hoN9wPD8FU/WHH0kRWEaymsM="
  },
  
  // Agente B. (crucipuzzle: difficili-8)
  {
    id: "0ef19e484cb3c4f4f9de78f44fb5a1b97a37daf75221d1eb3c8a2098ae45fcdb",
    sale: "Dj13YtPNNFYavHc77QZlkw==",
    iv: "7N7cbrqurOHSGJ14",
    dati: "E0ByxYnbfHv1bEAivA5MI31IYmw15T7dC2tpObB0uz3atPMr+Zao1pDBaTBt9dBLlreb02sdU/gXnANb6Uhm7ytk2dkjsZzka5VKWhvAkH0UWOKVDDGP2tewZnlu8TV6rYjcCDKHmXdLZdHFZmyKjlAMo57ObZG3qWlS9Y8p8V3l+G5ejzu8I55FWWGYsIKPcsBG/m4IjYaYplVAu5MGbP6Fe1H5ZAuLPtsCyuAk1sgMuaa/VPqHJuYiSpwjb2/uniS9xXzr0Uu3cvfVcKQHKO7RhXTyBFuomzEPoVdCfPivcfFe4zLQlIHanSGlHMWf/1wtnCwYz2BUUkCC"
  },

  // Agente G. (crucipuzzle: difficili-7)
  {
    id: "bf987b284c40efc5a40a4d46673fa1b6640e5796b5ead898524b08d134886745",
    sale: "cVTZJ4TpKSuUgeYOHtEHbA==",
    iv: "nlAn5YUoB4R8s+x7",
    dati: "ZnJZlW2lvQ0Rddcuu6Lf4zxSzmuKJqPPKaWIQSds0OtPyWmYfqmi4vanCEgrhWu26NcnNwQzCCALWTtMSQDdbxIEDEeAFmqkYOLDi7o2bN5nYU6X5GOhClER8vuxVGcYwntEnfyL2FNjzKTXKucWSpLFx1vCs+2vWIP2vUz2g+YgaLRMYDKOyzdAJDnffnIuxjGBNDjw2wjdJyO+7lWnnFHtP4Os9ePMkKuLVjN/rgXd9PKxAI391BVN5s6ou6WPDDHz7rCwzrQHEy7FYgQ6X19QkogokeQf4d8C9rQOfjS2msPcNC/QxBMhH/jQLaqR2faBbiG+QXYArZ/t"
  },

    // Agente A. (crucipuzzle: difficili-6)
  {
    id: "251dd6e812b0089f8ea44b7dc01711c79dd6b1e2e492e4176ad8e0e374e18514",
    sale: "WZpDVMWEuiRUzONQ1WpnSA==",
    iv: "N7RGYG4qqDs4RpPX",
    dati: "3gmk/BqZFc97H0pMnX0xnH4Nb9YysqS+Noiv6uQo2OiZAzZBjae4nzmcMCUWgBvM16HnJBAkLEv04knozkH1gGG+1xbnbTWiBw2kowXSwM5SpHGf5IsdcBOOao6FH7sIZzX860jxyBKQBoIcWHNdbTqJdO/gbIQqyNA9FUyjrv/2Fc7sg1r1R80dgPYmxLEhZ0j9abyHVfqtNYjFS6yLrHMnLlzL43F9k/gsFGXM9rLZN3Dagl9x+nIsumNN0+fklZ2zZ89sUXYTFZhGTTai8ZLGccX5J68g0GXOGz42UdYkc82DIKFGxYIZOEv7+Hu2g788gRBnUxm4i0Fc8A=="
  },

    // Agente B. (crucipuzzle: medi-5)
  {
    id: "871a9bcee423a3b71e365dba57d780b011fca563fdec9ce7243f3e247b67c42f",
    sale: "fgzqNpPBct06MRn836E4DQ==",
    iv: "/iNov0duHjfPHQaa",
    dati: "7bkePDT3nSkdru6jz8HA33Dh5dDnpTJ0SjsJi0iSlaXCdziA6BveMm7Vvpp5ZpXgVQLiRmQxo8oLyMmYiRv+CHIuPLxpPeSL7gAlBfsR3Ls2+kFLieGO+9KXNS/fkrUwdmqVMD67L/pnNrfmR9AW6ySCu9OLBr8p/ahp2j/rklTEMVqL3+U6EtDSRdBnHSW4KOLGIWaDwaBFR0LEhU4RLsgAKZxWRxa85N5mSJk+7X8lgCaW+zroXUL/LLHlLPjBno8iCxEI8hm7HCvwQ07ACUDIn2xnWmusKq1sCgLqurfBRPKHHONWUoaoKOBpfpHAXesMCUXEeg=="
  },

    // Agente F. (crucipuzzle: difficili-5)
  {
    id: "8b4dfef7b801f161b11ecf2cc1967922ec84f8433a8bca1ac37d68efef409794",
    sale: "f6/g1OuMq4hYlri1bH8Cng==",
    iv: "cZhExe55bmnQhf8m",
    dati: "hvPBTXfEYWbW3wWaKaBEA42bRu1b4YotEB8JPuRRvSafCb+QAbo2wsGh91hjNIsyFywLVwn43Ko/AwXZxZOCZ/mkFLyZx5eCD0yM9iRlrUVZ4mADbaEW1GYMnKrj1ESo3FM/hiUoSJazg6LzwSBXj5fYIFirFOxC9cuR8+BQLU9TM0rnRm5h3rNc7G1zFI8Mbp/2orSoH1hIn7o14u71N7TAIJBMDgEq8HQw4ni6OuEWw+JPoK6/xowkvza2vbNh25EXHgWLA6HDCOhrPCO9bjHvPP0cntYD6k8jYzXjXmNH7LACLXVnGLns1akVnGBGf8l4TBHoPDGlBFaSclo="
  },

    // Agente L. (crucipuzzle: difficili-4)
  {
    id: "b908e28a003eac528f3bbe6b4447a14dc7456a430f96d4272a8c8324a19da4e2",
    sale: "umWhD3fGzskfLvxPSI2GtQ==",
    iv: "4Fjg1Vuj/nKuzRPW",
    dati: "fjWqAX+TjRm5OlOWf69ysUZsSY92f3FU2lUNovokD4nMTE8jCmXE+aTj2bizKltAI3TiKBjr3/YpxgnAB+U4mPe2kO7itsbvqtJ1YTqU9UK+QpmxueaEsr9jRlEOuMdbuw7MNWvIyS1czMJ600HT7IIlisYER8Bwcogc/OTsl7ab7kFx12sPO0mFE7wxzzp2y1xfuvUr6UeGa69mmcplH26UmQV48e8GiGeagdmM3PVicbIdWqKLuJ7jVU0dzv0eticCY+ME2imFiPOXi76ct3uFDrlBRlwbIjORYw88WJH4CLfsc0V7zzKg1aS6nib/cK33oxCN76sVBgge8SA="
  },

     // Agente D. (crucipuzzle: difficili-3)
  {
    id: "15b18b2b16c73dc1342a9da37f68d69fbfd11c60ffd7cbf0868f6bbd4d91e73e",
    sale: "TevcIcnpD09Bz81/IihO9Q==",
    iv: "aCf8w5A8F6E7S0i4",
    dati: "HbkDS0KpG0CgUXONuc57XP3OLyhDdscsV9xv3RRhYCdJKIslPO55d2WpMwk0UdAksesCiC9S1ofyHHyYZ384O1JBqX/pHLE17d/YMnhCR/6XUagIq8WNmGrlHOoBImnjFZemz7IpA07n+43vu/GjsK37jL/xAFDcXaaeY5QqzdgdP7blLCzX+R0mOguZJLQulMZEwyEzQoY5pkvcUz7ByRkxBRdzpp23782K8McNevMc+U45EmbldfIqgSg5LRVmEz2+48TzWWnfKHnOnFASU5TRP+/dTr4o1/9HnaPnFYLq90W3FvfWZgTX/wQ1QCn1vu6YgR7d30aYX8L08TaMGA=="
  },

    // Agente C. (crucipuzzle: difficili-2)
  {
    id: "8a601535bb9822fae0986a5be37b2ee8cfc5c6d4e1ee1b9dce8a6c731f7a0a94",
    sale: "rSVcE7uOfsdo9L0HOV8QjA==",
    iv: "Iz3VtXbsf6K2am/a",
    dati: "hzzYiSdYiOHelJHP1v6VUVqXgxCXdot3b7wPRuYWCWspJUJbU/ZKyngVfi4S9mvTbxTyPJSjBJ9PVM1utkr6Eb25nnZz6c7dwlrvApPD2R93whyLCsy+QMSp7ImkQrPImAx3RTYr3HO2xYEVjgf1gucIbtnTdaF4wRnEsOerwt6BNsrJjR7J8UFAm8IcSKZVVq/P9t4sNJBpSgxVfAKTntHs91wSMQMoy1GXLiVywsHHK0qRt0pGfB5lCz924uRCG7FNSQQApqwH3z4SCiFne9Opi0FaeIqmnaSN+XSYIN6qSVaMONEs9z6SUPgdsDat+KsEOlpxdVKdqCvKxA=="
  },
  
    // Agente B. (crucipuzzle: difficili-1)
  {
    id: "667308772914d7d93814bc7254ffe880ced51a240302e0b5b27ed34b694540b5",
    sale: "X501iJD/z6DnIbteWg18WQ==",
    iv: "5T+M84wnJh1/z5SE",
    dati: "Vtinjh83SboFWxpXJQ0vj0yUNXuc9BUbnveASInPhrFCYWY4dU2JnC1BAsOwkSaHCOubUmycRZsuzmkc4sLx1mZXMMauABvpUaPFucrZaGjh+/SCQpHt9nGCSOSjyfuYulriztPVpmMzhgWxjHT8gRU25fu9+WY0JecICze/1wPcI2Ovmh5skC95K2BES2mUHIvKoimw+Yb8GLwWG+kTw1k4NLUxM2s0z5giNrgVhf6NdmmaLArZeuwBZLUA1wNWcW7FN9Gl5t6NpfUjTShSo3MUDXKlf1CPXEUS/QKpHuBbFZsMTqcdVZ2wg547yOxo3Vdz28m1xlAiL+A15w=="
  },
];
