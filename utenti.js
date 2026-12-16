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

// Nikolaj Benedetto – n.benedetto (crucipuzzle: difficili-1)
{
  id: "ca60c615167b1be0214056d1b1e9af99380b74acab39af3f3a6b10c528429db2",
  sale: "jEse5DTo88C6JeNwlYJ71Q==",
  iv: "pTLqn5XbSeBhFy6L",
  dati: "R2ENuxjRWNJOWwi4VXaANrpsk+tDDwTTstTCmjceEgJgNbddYXvaZZuN1MgAyTy+RpcJiGTu1FC4qbpE8Vyn9gWGun+b/CzRUHXtKA5VVC56y4knthcB4jlX+UQpJeokLEAGe7Xubvu8LOXxkttznqZXKPoTY0n7x2yD637RIy3T7+w13JQUHjP5aPdMFIu3AzGDtRyf99qbqXl1qKjphlJ3i7qFAA3K4jwS+yPdsaiND4rou29unUThBpf6fZG7FvPpPwicSjJJ+2R/5hxPufqbmZl1VGxpvFEn7YZD9fM8+bEYyDE5rJoFLKmMXTWPPV8mZg6ZyQY/b53iMJrjohTctqR8+cyHH+4Rkk6tm4GYYS/KYF32Fs6pemzJSB0uVXdEGBpXJ8KAvDvGroVTj0c="
},

// Yousef Bouhnik – y.bouhnik (crucipuzzle: difficili-2)
{
  id: "97abc0888e3cb9521e602fdad6a68dab6502b48fdce8482349741f7e7a8f1413",
  sale: "M2wppKW/Vju+re+VX4HlZw==",
  iv: "FvqoQQUJIzcoZUye",
  dati: "F1T174sG3mFBHGAEW/eZTZSprc4fW4Lxamo0amSUPnWOA9B109du+3tAaSxmA5y/TtoaGix7efRDc+zKAEiZzt3hgppLOejzX38T6hD0ehvlLv3sFX8DHV/vvflweufDcVD0Ggif8zs0WG0QwhVVLNMnDvPCB48iGl6GD8t+X4VB4GJ+I7rES2X1JT/nn7dKUN7T3wvFTsXqL5IuVw3Y8tnci7Rz16mZ3zPHYEtcVbYg3jLWgNYttlO7FBLxg19/eCa8AQ3YKvysyPHowPQXBABVGV+ugGPOQYRFFrzZXhmSie75wtU46NSfkAppi1SMD53v3C2O3Udyifq4EnpuNJ+W12f3srBHicOsJmoJBEpwFE+QHLLjAMl5oYLB9Y9oRqop4kVKuCvlAGYj"
},

// Aurora Bruno – a.bruno (crucipuzzle: difficili-3)
{
  id: "dd28ced600637b15b2d19c0b63d39e03996be7ac856c43b60865fa4d4c2f49f4",
  sale: "EOc45fUCdQb21xj6GTvBNQ==",
  iv: "mL8XyMQafKh9XLCX",
  dati: "7El0jz2TqD/PfBOCevIYbDfiKwQAGr31nKk/TFnHmhA0CFptlmQmy06ImlCVlcQoKc1GSXgA3WED1HccxkBDY23TNtAAPQuCP8AcZygrzIkwV9qTMmUYaWJfm6TyyJsQ94glqmRNKPedAcvtMBy82DYnd7Ka11o7uKGmWbmdMzVgQl/Bt5C+zVKOvyv5/1Rx4p2Ic0VZ8PFOsBZe1SFLGhqhsPx9E0jg81YRZmX5jbKu5xYhR9HNyyNdXZNoPiv0/lmrK672uZEAVOPUQ4LkFQX6G7OOtFxNGYt/reZDNuJPVONffqRcnyMCd4FeYhyHVu8/kP0e/eD14v+TSkXVOCNu3wntFOaHjW1YC1clo8tncw5dshBCTGv6LFkXWF8O/rJQam+LJII="
},

// Kevin Capuano – k.capuano (crucipuzzle: medi-9)
{
  id: "c26879f33ef7a56fbdb2fc8d8c8e2122518be732a19ea6ca7a02d57389b4f5fb",
  sale: "Vo4F0Q90pONUXH9JwqMtVQ==",
  iv: "3+fJRh5ow15/RN8q",
  dati: "mk4A0wudHR4kvLNpr5hWpSsN+oL0zTqLdj/8lYLCpNA73j9tmg2JhhH5FeSovVg6ZsdmaAL31RUZrBr5xcYE0EyI6XRiUsRGA6QSv0+h0CWjMjBHaWv79JoKK1tHJ27EmG4aLc+erTXZK4vEF277CZHL7D75SnlW2eArQnxxzLm1I8EecS9iboBeb8n7ssn0K4j2S33OW0si98XfKKsFTQGbBZBc+psqS08kjtz+lw9Izryz1otIuXoDWA5HjTOyrAjrmQ+w4zcZtTLmQ+cAUTCHapI5qLw5P3UMdVhmqKcETxqJK1SNrqCQeNKigY/W6Mr8kyEg6pwHICAj0TWZepIa5uwOt7DAoMIWic/YpZZhfK8ZtttHSAkayXne0ffYpxgVmAA7"
},

// Beatrice Ada Carone – b.carone (crucipuzzle: difficili-4)
{
  id: "0ef19e484cb3c4f4f9de78f44fb5a1b97a37daf75221d1eb3c8a2098ae45fcdb",
  sale: "bGtFahDth7LA4qUKSsWovA==",
  iv: "p/mBa+X/m2klrmDm",
  dati: "Pdd6RGXnbjnjCjHJCGEx2xi14ubzN+FMSd++X2qbJf7pAD7sxNLNi7PsIoLP6GqB+kRiLoHL1jGVsvYWmFWY8t4SHAPX9XC97pNIKYGRri4KLvuqUKEjAzZhe+xUCRBgBghLQPU4x3FhHYxISmBrVlyZAXALecxf1lgZp5hsuAwehq4lG4lCdI35/LTo0CUc7upHZDGVq6E1g1FByURQCD8Rdw9Eyo/Z6z3Hf2aXgdKssQGdOCwahK070wRsbuWUMFhLDaUdnUx+yfhmG6u6IntEWciiIDpHKvDuj9bjCFA6m6d+0t8h7qYueN2Sl8I5Cr2FtTSDTynsL3Ao9HA2FzH5stV7pxmYSVCHQxzCKP+hHemFm+mf5DGe92UnprmGn3kw9p51v2QVyqOBMD8LHQ=="
},

// Greta Emanuela Carone – g.carone (crucipuzzle: difficili-5)
{
  id: "bf987b284c40efc5a40a4d46673fa1b6640e5796b5ead898524b08d134886745",
  sale: "HYZUq+jCBFli+lqY28zElw==",
  iv: "QeKZnRU8LlqN6d9G",
  dati: "bWn37b9gXaXA3XQ8oi+sPau4AHjrOkQFHTq/pzUvlYYtEjVQIH0gKMofmxDf0gBkrChefZNm1v7N4F/aBvPLHeYKxFexrUEJ2MIllTGXd9VwF4Y7WxB5TYNwUNLpFY8mklUQO8Xv1LpObvwVJSN8YEzo7CZOCBFEFwSVhN3aa/wxxp+AOdSx+xo3c0d6P0RCpoFXW6kimABon/Sy/waC9YYnzjytF/3pCrH9Lb5eJlcCAPufaVgI8Qis1rw7XBNwzEy5BqZHMsMIXkncfigL5L6SnRx7YrHgZCyd48fl/pc1LyENGFQhTVdF7ef2n0/ph4/YwxRoQnHMCao/AlCLS6yNCpLnC43WXBAT5t3Wa3ehdNiWp78/f++JauttspEtsUFVNbN6LZKL5WT/8Vwq1/oQ"
},

// Mattia Catania – m.catania (crucipuzzle: difficili-6)
{
  id: "8151f53af70e167733a46538d5fbd58466d86a480369ae027d934c1dc8ff7b1b",
  sale: "jnGbhg2zB6IvG47Kmt2g7Q==",
  iv: "BX6TNXdW4cFk+jxx",
  dati: "KY4M8FiuZ7szxlnwVlanGS++TGiXf6MgahVyFJO8oIjhtnMgYa2U8Q5PVtvAPVZsNSyKcsgejSvp2OWzR7aWtH9m7vWB2j5BDYpnegCXbOVDaxy01xh/bXvvdFNoBJgC4fYVyRJmSEJ/pfTznNJt0HedT6FufyamEChFmcBUZkG3oUBmKuUFLc5IM/iE930yuZ4V6AQXO/LefXyrzdGYh0g5IUVEDfWTUEk8fYc4+z6jfqshRsccHW8zAr/s5gQmhXnrH5q0W5u+KzCuxu838owkWPRCvtY32bQKHA2JgFdL5GVsgR1cVzi1eCpIF24jdLLbRSPGEn2QN+gyk5j9DStm/7Jz83u3NXz8SrjogTnaRbuOcaXtD37+xRX3rWExGlq9ovp/FWjMM8Pd"
},

// Alessia Maria De Palma – a.depalma (crucipuzzle: difficili-7)
{
  id: "251dd6e812b0089f8ea44b7dc01711c79dd6b1e2e492e4176ad8e0e374e18514",
  sale: "YECRjTFymxacksjFUNW+FQ==",
  iv: "KHwZXlg872hEI3Fm",
  dati: "UtD46CUzsoWUvMuBK9TN4Cw/0MEawF4Gibp8/kTWAB02ktJYirdv2CefMS+LzKPm/68V0PD6eWMeE1unTaZIVq5PFk1VDd0ZvsHlbtsMzMasLiBlHIQns1JdW4AlccKCPUATQ576Xa77tj1PHFqlCHpvvbtMTWIEinRWJ1EhW74vRa2N8mXX4mSK3NcQ7H03Z2XUzBcaWirmUhPHfm6SSDgpwbnT2Sv5tuNT+vvoxju1rurzkOPYM9bMc7+oluJxK61BI4UHkSSlGS1W2D/kkdUmmD4BxXJG3qfZadLrLveEcYExzclqu+Mry7ErSB9P6oPTLF6SjRk+MzKkhHDmKzmPYPHQJxskAv5wC/LjB1DZVMYAFo48PGKXCJJkMcE1W99Z45qGU8f0r23qrQmF2tPrRY4="
},

// Benedetta De Vivo – b.devivo (crucipuzzle: medi-5)
{
  id: "871a9bcee423a3b71e365dba57d780b011fca563fdec9ce7243f3e247b67c42f",
  sale: "pcQy9v2oEwiscLJfwiAevA==",
  iv: "muyik19n7mZYHUgS",
  dati: "eJRDodVIl/W6UPKKpK4NDIKhIIGgEPxr2PHGCVzshjc7f31GnqS7Du71WWBjsFjxtoJzzemc+GHcWilojvyYY/z7QX6Xxv3kR4e2zfrxeog0Plemc1IJdxuCymAs89MDee3gDfshgEJp1Uwc04o02932st1NMU7Ap3Kh247j9E5fWkODC+6gabAEbA/i39ZI3U275DMUgqdIk1lSGeTdonNK0WwB0YN533vRUQqYTt0OBp6L9jTHQOxSm7Sr4Ro8c8PxpUiI3wOh+eVZVCNlYDho0Ku8ZMWQ8W/ATqw31k8Vh4BlRO6MFBFc9mW99neoxUTpsT17CyEbZqsYSfys7i2I6VOOhY1ittlGpX6ww1SrTGrvzaYussKzqAIbJJrhcKrLz0bvLcuK"
},

// Federico Saverio Gonnella – f.gonnella (crucipuzzle: difficili-8)
{
  id: "8b4dfef7b801f161b11ecf2cc1967922ec84f8433a8bca1ac37d68efef409794",
  sale: "fO476+n3DgqnCkQWtRnfpg==",
  iv: "OLp6HTKH4a6gbzmh",
  dati: "elm36gr7oTCv4RsIkF4/BBeW76j1kg9pohqMwMEF9mgfK5uNa/w+xvQOUhuLMK0KBAi8oKFdgP0vh5Y6wmaFx40EAJIu9ZXzDqDCYj4KHDYcOIVHYBc/XXvI3WLTX1FgG1mOKdlmSKPlJimjpc/1pi9RYu1cn/zEZwpXps+2t1ZaWCzMSBjQqDUxC9NpfdpugwkYvXyQ5/WgxVLCJWt+xj7xdehaCEd8qcWgqUjS3j8HZUB4Vc7CiXxsPPwA+NZ/cFpryn4BLx9Yhuhs9xH5P285z7W34CZdL1x8+Lu0hPVvG7aie07y/0bdft7KKIExdE9yCeJxzQlmEOyVNJc0y7FQ99YwpFYvnppXEWReyCHXrErfzDcDsBcWQhnHQvvFbpDNfWv6ySwtLvC7iC6lb0avAb2cKF7q"
},

// Lavinia Laforgia – l.laforgia (crucipuzzle: difficili-9)
{
  id: "b908e28a003eac528f3bbe6b4447a14dc7456a430f96d4272a8c8324a19da4e2",
  sale: "UXKgQzsUjIvPr4WPJAwFnw==",
  iv: "gTvnDHJPIVELN/DL",
  dati: "eFZHjsiqZ6JEEt7s0L2CTFu5D1I79yrq51SJTXf1xYjsis6l+dvqZ09mkFcLOcRAGlT+Fqmk/+R5nmkZkZIZw7La+c+sKB3oyMrEJ8R+n2oHE2WhtY4LO5thiGCmHE+8Bsl5fugQQtmOsU7ZqCPYbZvGPdtE8t9dgTQcOGxiNXJkkFekuL6a/70ieqhuvM9+lDBpXhcBg6FrE5SDDbdkExvBOet11+J/wjkND5Hi8IuwbzJAJn/AoOOfZgLj1nVJRxIoL1J+BcaDhSY7II0be5auOCxiJIP8vptWCZjf/3WcJrxuGzX2H2MLuKR3RpQ5pZWus1MX+o0yx3LZF6OAdrtOqwKKzuPjmm8Hdg2NIYxIQnRFIaj/X+Hhz0b17YZbKLQG8KjZV0CpIpVUF5Ns"
},

// Daniele Mastrorosa – d.mastrorosa (crucipuzzle: difficili-10)
{
  id: "15b18b2b16c73dc1342a9da37f68d69fbfd11c60ffd7cbf0868f6bbd4d91e73e",
  sale: "TTd0jjKoS8lo3TzyIrEL+g==",
  iv: "nWh61JL6FI/eiQxr",
  dati: "hXwxB5i7GmyXYj6iZJLx+ySaXZSmfXP/4GRvf3FpHo27vON5k4F14OWywCmKHJiCHFSrBfB7bawZADNAsL6Jvd2RXKfuWyzWlBRcvggUo29ZMjQPiILw+bJJQu7MA8DjNs7orebP07ze3iLIDsd1hQlKR1jbPh0Ue/a0AW1uTGSEL5haqFJx6+dfkw5v0o4XPD2BknHCzRsKAvU1XbA7SaZnnWRKTiQ+TqyP992b/6yzOQNtD0lhzMO/89yx77t/l25e09H9OqE6EMHGIbmfpPExWzRuIo16snSij/cyf7W1GzzNkXdNlXbMsdu+rRQ868OirgRVaXdKMjkskG9qdt9k8iq1F8zX2afcZIl2m11lN0OXeekD9yeei8RJaG3ijkux2oVS5vLdNYvXq4ah22jWoMQ="
},

// Cesare Modugno – c.modugno (crucipuzzle: difficili-11)
{
  id: "8a601535bb9822fae0986a5be37b2ee8cfc5c6d4e1ee1b9dce8a6c731f7a0a94",
  sale: "SwA8VG4FVJp5E3vesFWjSw==",
  iv: "9ju7sUtPm12R/FxY",
  dati: "hjWU03yYQIoK9wEr3zyQG94/o+B8HTcMq2oOVDBmF+IsegTajlLDXnI9a7HJToM9cwopljKKAae/65X1gx3ap7S8uEEC4IV3MknVSwpQREaOIAahDOOTP/TmEVj+PkM89Fn1Nznyu+a6gLnxl0Nhi5AfY90l0L62ssx4KBWbaTPrly0v+n/Yc+kZoO2xCpo79Zo3HpWZTPFQVnHzwzQpuM6BmZ6PCPqjT9sJaXXNBEy0BC1cwTLJtk2nnJbyNUGYmybLbjR7G48hEmukdTtyrosT/XKveXH5oi+8WKgD84a0eKZd5IX1chhnBeu1KqD5kEAEv0CTo71gaySXcp48LVgKL8Y7bdjlMFNry6tOGagXG3wK82Twp4nBLeWLB8hfnpwN6rP1uzjU55oKPQ=="
},

// Benedetta Petroni – b.petroni (crucipuzzle: difficili-12)
{
  id: "667308772914d7d93814bc7254ffe880ced51a240302e0b5b27ed34b694540b5",
  sale: "/e8xOQGGBa7Nj8I0WFRJ/Q==",
  iv: "Dok3bR7oJnO/1ISm",
  dati: "Ga+WoBNLXIQEabER81Ezes8URrlB2MGTdsc9NyN6D2blaL0s9t7uEhX5KYUBfjuJ3tnvt/Q/iq9eFNSJVRrhTZJjCoC6piu80lFm3knnIbGy/5kjhxZrgGqSoTVwhL9oYqsT1C9nm+RfzWW/m5np7URC9Y3uGthBFHxlzwvEqhnnmUzTGuZe8wM31E17Ei1qPTjUUiUq8avglX0jg/xY3eVFaX3hQnZ5Z5t0HzWvkjzAsZYRoquNFWXJFhOQDwkdFT34hczOeXcv9pthMAB3advqZYV6RJBjhktgWM+yDrawH4iXO6llNJqmVbNIJFDRNVQtIghA1BVWwREDOJPsr8pdgDa+GnpGDVc2/1BZIGU5YESUnjxs93GurzyUVavCt3FoI0npx7vxljfZE+qG3g=="
},

];
