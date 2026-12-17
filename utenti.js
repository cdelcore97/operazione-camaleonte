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
  sale: "wWlamuQm7s8RHHnnElYVGQ==",
  iv: "5c9WlN2xu3cVe8PJ",
  dati: "KaBZKngwAWb1rlteJCo6o+ye5a5AW3ABGLvO++YTbkq2GdWlNyg256CpD+vqnYRwHS0kcZHqHn7AfzLySRk2HTLOTG+vlhgmauBhSvBTXFFFwkxO88QQnhr8wm+cFIR62b7TpqxzgCnsank4m4l/ofmxliDk1pC9uMQGVTFYbttdnSTKkpkaB8RnADAG9EIdJmvpMQSVQNrjmpdBACBG69qnWk66RvmetSDXTX+Cl+LQ5CFRwLV1c8EzvJW+/6A007upISIG1iomXmNaANKrgPbOIGvEFQ1RJjvTHWlkA1ylse/jkwNzGNwEAugh5J1P4FikqqdyjIjxtPCNbu+PBtqa0TshY7YQXEr8YOB7ZBCkO9k+EwcY8SWNq7NZ0/40xE7ydG/kDniNOJlUs/YvEYQ="
},

// Yousef Bouhnik – y.bouhnik (crucipuzzle: difficili-2)
{
  id: "97abc0888e3cb9521e602fdad6a68dab6502b48fdce8482349741f7e7a8f1413",
  sale: "eMb7hrkhU/FiwbsYq60NVA==",
  iv: "tAbN9mMLcBsrclkq",
  dati: "G8091ztfwBsIo8ojEudrnOgeC72d4X4ok0pMH30rTYc4vm/8CukC/9edHMSx8HgPTDwCLhWmOseLvxb8qAzwKYo4O5StPdX+41ANA9J6GhgaQ1BdhY/q5MRIEVAhiDY8ABz5AZSkS6Zp+8nocfEmK+rzHqgSTOObr3jkOMKhA9Ue0qLQGCtsrdl0N4yidcCS2TOjMvGEsxQTql8JUuwJo1lOb7COpR5nWBMqmvGgzdXM2D15HTjjekCk+p5YCYyFtN2wfVe0jgF4VXjqrg+ch5xX1hEfS1p2q2+ZRPM150euiskAtQ2RI5IYYSHZM5SjfsgHyyLtYLhZQkQjExkOghsHoDettVQinYVqgqVX76zRnz5qWnZUAZIAUQ5EiKJ23jefwCrL3Z8HcygO"
},

// Aurora Bruno – a.bruno (crucipuzzle: difficili-3)
{
  id: "dd28ced600637b15b2d19c0b63d39e03996be7ac856c43b60865fa4d4c2f49f4",
  sale: "5QielKwIDgS+N/oW5mb9zA==",
  iv: "4LhzG2w5XXXQYBms",
  dati: "rvGh4XuA2xxZUyh31BjvXSz3BPgGamTkOgFIx1+vzuk3QJ+Am/XopUMPXL3VTfg4hMwK4++wr/i/lS1zGCc0qf3zQdr2goolUODqPyWP81W2OTwPbVALNwwfSgdEMRjt5MFlWJHjSElOawsNRcN27QRS45NZ6yhVAAhmiX+OmPBrkcj/vn3oA5QqwTtUMcYJV6EqaWu0Mkot1+QsrHgpK7fbNpz2a7UNUv4u08WLaP7uaqWu9HEYH/8Qkv9bZLV/dL//3Nv8FzdRzW8RvsRKBT1gcsotEqW+Lb1TVmUgcZO0Ngt9xR9GhLJH+eWrI+kicddGkRjcZ0E+LjE1KUis5wbZN9sN7bBNnU5YxWNhp/127ZOFZ3YFow3FuyfvGVASpZplKwwe0zU="
},

// Kevin Capuano – k.capuano (crucipuzzle: medi-9)
{
  id: "c26879f33ef7a56fbdb2fc8d8c8e2122518be732a19ea6ca7a02d57389b4f5fb",
  sale: "fXDol0dd1BwUSDSDgoYY+A==",
  iv: "Lafy0ctl5BwkCb+Y",
  dati: "xq9kAvsDCwVwu0HYlF6jCbEDZ9ZCAqx2RgKydgj/2t5ZO6sp9wv8rHthkk4V/JzZ+vBm5+r0rJqiJZ/Ul57SiV0zto9pH4LPMU47GUdwp3APAgKhH1JDdkYLjqxzT28Yiw1VZ3t/8p/wlnq1dvFNeFLSbF7UIfzRYhINlGUBncBuOQcqLOvo9ns7KD4NM5cr1b3fdDIG5nqEBKV9wbRFTNhq1nvFzsuHd+IJnOoRtljlHm7p23hXykCdxyCvhEjCggjOltcF5SxKAjhxWEjwJx9GrJAhnhbK2af97CpkVa2MubAFUfR4/MmRLjhVqE6Tmdmxb/A8Jz5SZuHi81hPRwAWHb8A3QbKiDemi/UIhat/m1jKNOLSQs2KOxbNV6T7C7mrvAF+"
},

// Beatrice Ada Carone – b.carone (crucipuzzle: difficili-4)
{
  id: "0ef19e484cb3c4f4f9de78f44fb5a1b97a37daf75221d1eb3c8a2098ae45fcdb",
  sale: "lsx8/siu/zs9hqP9JetQjA==",
  iv: "Iw22asCEGM8B5rpV",
  dati: "6+COHQNUWfmTkfAzijQU1p8QYGyHJ59ULLvJBhQZvee6rKApPJ8fHHcz6I4ABewI0KFpHGvHItM9GXIbSYQUjZRuwa6ZodSY4jt5bNT/w3mTU8tzqNCE1/7g6sxyYM9+0K5TNvBlWFWXiUgHIW5YyUUe26keYa/jgRtLih4TKYa104Cl1ADIO54zrWLGTFx3478AvJ4pyKqFWui9uH1HutQljcwErDtmXiSr/uAr3Q4rDgn+3F+P/uxkBkFmKDBJZLYx9KgHFAL/XkuTKyLnbHFXTdDREQ/pi0PEvxZSBV41zOd/PWsRXDAXkMysCJ9ByilqfzT8l6FvLwKKC6OoR+qXW1VSJSdiMUoUDKnFr7g1RxxeaaLHC3y96ijes6btoo/aXYzb+mbE0L15g3CXzg=="
},

// Greta Emanuela Carone – g.carone (crucipuzzle: difficili-5)
{
  id: "bf987b284c40efc5a40a4d46673fa1b6640e5796b5ead898524b08d134886745",
  sale: "yZvm7HVkGU39TMh46nda7A==",
  iv: "oAj8nUhsTOI5OMd9",
  dati: "KaQaJ2mx/i6XpuKRLjHhI2F6hXCx+7DGTuf+FFm/a7SRxn+eipKcNjQeNXqidyRl3VzIynghT1oiFZcTCkY+KNy3YUU7FhprwoQxeHtUrz0HbGVSyVxRTCB+XILx51vwRzCNWs70KjBg3K1Zu5xU2mtYpl9Sk+BeWLBnxtKoEde6H09S5BjdiAjna4gYkM/A5nwUaeq+bvCqNeVIas/BH2ALmaw/d0faQf4KxsYi/Mx1HNxc0e0LXpy9NAj7ANcmvHlaoI866pUjSuDf93CJ/M86XGvSLuNys/gWNCTUfSnyfo97JrpwEXv2iy5KHcA0tvEStz4I8H/cOrYFp8NzepcIE9H8ToLD5HARrkX4okskkXfgjcH3h8A7OY2mLgtRyMH+GKHtJ9U3LiA0JLMLZeVB"
},

// Mattia Catania – m.catania (crucipuzzle: difficili-6)
{
  id: "8151f53af70e167733a46538d5fbd58466d86a480369ae027d934c1dc8ff7b1b",
  sale: "eU2ApciRQiiR98Rc3yOoBg==",
  iv: "MscBC2Bp7l9PoAMI",
  dati: "vDRxUyij0AjENSXGhA2xDCyZW5ZNWneUCJEmhha2ubYuP+ybv8vMe62SDkyKPUL0jdMkU9XFv3Jdp3FgY+ooyfEn4MyPQ8hhnQs7EfRvshcXb9OPfcuwrej1zN6/pgmgnn57FdczMKNruviN3Le3F8DL+b6KGx25b0Kmq/UnlN5ic4D2phxp5fjfgQe/YRJDE/fG5h055QXHOD24TFgV2IZ82+kV/vUQMBkZHDmbTjVD6R2qp1EpAKuNkBLJnn0aKBYngoWi/hU0U25TaiB6uDSwfgfQKFPJdkwqat9zPf3z6CcBoQvRsMbqP4MsYPkJXDWlPmCpsKZxm3Jp7OZLpeVNbuW9xA/FkFx3zacKBdDUb/CdlO5TtrWQE2nNGY+H2rVX2yJ+DPlVVPX2"
},

// Alessia Maria De Palma – a.depalma (crucipuzzle: difficili-7)
{
  id: "251dd6e812b0089f8ea44b7dc01711c79dd6b1e2e492e4176ad8e0e374e18514",
  sale: "EbesguI0hqcQTnWwcJJCZw==",
  iv: "I0K+8OHfmYRh8fo1",
  dati: "QpVf9gPGin2swfOsV1d/ZYfo37SUcfIT9zTDbjzDjhXlkXJcdolnSp08sXkMYVwkUdfKOdqLnmMIf4w5Sim288ECePjRTqNSJCWuYZuAQa5G9axK4QY1435kgozVABmaCyaCZpR6zySZc5bRX3phrQnsjTHV6n/8AzueE+gPMMawBGiNSNK+V3UezqzDZ4+fZeiy2t1q2jfRjHNBjzSeurAhZ2Lr9JgrF6Az/dolQyICn6EjlQ96UUmY0GsP2/U5ab6Laz1MCsLC0Y5Sww/Rkf8ScPxsas+Cl16Tu+wUWJEKZF52rccxncFiMDyt1q9tGpgmWGWFGb50HoVRbrx9KwoFqOP6FA8DDo14wXaLxHOBROUr5asv1eGVTod5YqQPG1HNiGGjp4ZZrPo56Bg4t9caw70="
},

// Benedetta De Vivo – b.devivo (crucipuzzle: medi-5)
{
  id: "871a9bcee423a3b71e365dba57d780b011fca563fdec9ce7243f3e247b67c42f",
  sale: "hTfF6Ec9y5heV1UYDXmOlA==",
  iv: "drVwnAld/4L4l9+M",
  dati: "nvbPjIa7diOasagdIKojsW/N8C697++EoEZn88GtESNs56ropcVPfv8NJo/fG2kim+hLwSLAT+EH+Th2Z5o+Exbx/HtccM/Okc3V4drw1R6a01/gpnJYnVrzaAagd0Kk4+fqKV/DDE9HCCSMXHGkHORDovq/ZgSl86O5aArrJPiKFEkVQmqMFMZHBoOvf4ITBRQmkIFikrm2harWAm9S/2/KyfUmGSyzC+qQheQO5Ocq+Pg1KgB7FB07T/d0Ziz4R755PXnHICmQoy9zchbcuWt6RnNIglioEpzueTCnRk5ag7GnQGN28tYXQJUx15opMFl/F9VVu4tLtJl/6OM/EJvMB6MXyJRd835GwG/5mrI7sU/syxUoVTpcPT3R2PHGzjyVyZcFU4zg"
},

// Federico Saverio Gonnella – f.gonnella (crucipuzzle: difficili-8)
{
  id: "8b4dfef7b801f161b11ecf2cc1967922ec84f8433a8bca1ac37d68efef409794",
  sale: "6yYKhw6RW968i+j2cHPcYQ==",
  iv: "UJYpxLDpt8CIbbhm",
  dati: "ryxdUR6n6bKbCT2JzTolVwTJQaRCqsy9SDTTmO8F9SuOQ1tonx8AajqTg9iOemJYTlIT4woXjZCXzdYYb6KnagcwPF4rq2ZEzoCxBkzKfxSTbAUiGFi2b6hrR5U4AqlrAitv2tXOCFa7aGWeAKzwm87hrYU2WnOC3LcDzBi4/BeJuyJ+tQn+oyLz/4m8aMBp21Jz7hBe/lfA/KkMTrZRAl3YkEgGL5Z4nc9tUdAxG+joz5FoAJNiruIw2zmgAxqkOohKPUBLt1xRA3+5DBnD/ULdkmmdVbTAIuWG7DKutm+mLkVQCe3gP4p8sKj9M0yrGrPUYSOj5uQcba/gFwh4U6lpgfXgd5Sllq6IcEAKn23fN6QKIOqeNRceasGaOvTMDrRfc79Y51oGYfkUcvGqDzqghGSlahR6"
},

// Lavinia Laforgia – l.laforgia (crucipuzzle: difficili-9)
{
  id: "b908e28a003eac528f3bbe6b4447a14dc7456a430f96d4272a8c8324a19da4e2",
  sale: "52LQw5LLYTPvEiXRdvlIrg==",
  iv: "3xPjThTASQl4rxgT",
  dati: "NsZxyoZIo4sPionDctFopL3rfOyc3KGDDPJOzl7WrxolmM5eSA6YZNu13J8KrX3LgcG9MYAv7la4h3eW9ZwACnTTTvwzLe+x0judr+drYZ4ZnHhetsoPehzxvAZckJPJwTICq4iQ9LDU1Q+MOS8uWSghKZ3N+eB76Oucj0FHfDaX5ibvmIbk2qqrBfqSasGba8sPiq0rXO/2xgP1XDHOgmupqWbrCuV28qekd0GvmMuSJ/nYvVLDrnd82BXEvUlxkQnxS8qqJwbyBSKQKJ1CVmEk0tfMJxzRvdqzP4GGfF/EcqsmpFQxNVbicnAJ5XU9lYUE8wHg8T1cHVl4+f135FZZxxAJJuoNMwBRyVHvtb/erqulVf5xw3zDum2GJeTynvgqhLNRwy6WSFlinZd5"
},

// Daniele Mastrorosa – d.mastrorosa (crucipuzzle: difficili-10)
{
  id: "15b18b2b16c73dc1342a9da37f68d69fbfd11c60ffd7cbf0868f6bbd4d91e73e",
  sale: "nABeox850RJySorwsGue0Q==",
  iv: "L6RmjyBYw8yRJJGH",
  dati: "0uCjHY/sj72CVppVQIQox58A0NvX+feCkkhi/0ZI1gV66G+q0/nf2Aq4QJtySucWZHXa0NryQdBzRtQHp3kHxGoISQgE666Ny8AE8JZWUgFvj8b1doA4brwbnno6MsnXonThiWrsKqbiaxKwj78OxBAouyAOsBYeJIW02LAqA63gnAn75FMG6H0wrjUO0OKJIawsU/3OA7Q/SMhAX9AeD73AHhqtwzNTopn+4ed3tFsmlS7fxrsjEQjWqo44nj17b1tNhY/pbkBINutF+t/fu/+AsSzpui6HE3sLsiTlttMTtXFa9KIlmmsxbMVQKPkXlepP/HeHfWxft55esRAT1w0H465uRN4GyXdiH9S5ekW/PEyhyIfCK/1QrkE0PiDnnmdWktWDJB/t6+hePsT7o9SxG5g="
},

// Cesare Modugno – c.modugno (crucipuzzle: difficili-11)
{
  id: "8a601535bb9822fae0986a5be37b2ee8cfc5c6d4e1ee1b9dce8a6c731f7a0a94",
  sale: "3s9FzqBBz7XyIUNj+F9vLg==",
  iv: "xF541JnmrEfHp4lF",
  dati: "Q5+3TDwKPkRh/jMbK5azg02MYDTWHf55oNBvi3N7sfOQhuSW3uOrAEWJyhN/rCvoCc4WlyW1LwIsIgzmPcRJzK86/1qndcDlRa0gon1gDATtskEgumB0AJtu+lVI/1JxPH2TAUgmgQ+GXKa2OQTWVTOEgw/ZIUdVQmqhTp11wkPlktOGOCrFILtuZya5FP2UD1HZ/BFl3uCRn+kmzBeHjFLfiluCEkFuYCla4i8iSHwHqiTiWUFa22TOUM6wbjH7QQ8tSL2VMXlrtiXC6XXRRwWPltt3sPMQAvMR1ncJL4jRInOBfZ7Mrr6g5wJIE/rA6NEbpuLgdkyARHefq5uOzhNMdZKMK10OrEuFx1QxYF6heK3XBgNWj8eQom8sTZTQy4DpelDz0wgJbczGxg=="
},

// Benedetta Petroni – b.petroni (crucipuzzle: difficili-12)
{
  id: "667308772914d7d93814bc7254ffe880ced51a240302e0b5b27ed34b694540b5",
  sale: "JREz6Wg96afIwRqJu1vLWg==",
  iv: "KpY/H6WYoIU8Mv/K",
  dati: "EhXoEplH5xVHTuUG9y6uAffUDTFYoxwX8pzR7qVqt1exojSkmcL50MuPavi2QXrysbf7AS33OCSCULF2huusc2quOs/9SbhBTtVLQT4IK3ZdZcNq0wDIOdAFCkKRyv9Q4eoAArhOffhhfE5XRWEhJl2D3QWNap7EjQEFrQU4rmsrC6G5va3V1mqljkfk3dgtXVg+Wmpg6kk+onqNxR/wAywzFHhK7KPwFFUEJtxqSSR5FKIIf5BzykR++iXpCNWz7H5aNAegooazSVuHswaghm1p4bprfLac1HLaZ+TiMKbw5cfPVB/+PrSmIG2n7+HlJcNQbJkwLZltezn/Z8mnQubTJh7uUtoRQpDuJZytuPVtpmoLzmIU8amkHl5bD/uWeav/QdW245z0Y1y0Lwd5VQ=="
},

// Riccardo Pompilio – r.pompilio (crucipuzzle: medi-1)
{
  id: "667ed10df50e73773837e7fdb211a8e8f757b25dc45a4cebf5ba830ac5ee01ec",
  sale: "dLoYCYHIhJ87M8bXUqviMw==",
  iv: "BchQhN8owvTC+4n3",
  dati: "K9uCP29j6sMRQO3/Dr7tQdc3/y7oPUfkhwXtS68D+xPHJ3cWWQwC5DY81K1X7GXX/m8Apy8H+X7Kr7SpISSUoTVIhFJFRHhI+MVNa/z9JsKlR/B3Kymu6wRo4aiWJ9CG6f35wyN19t2iztIlptlw20zdmzJEh/sGTZEdWCFG2EBnLO53ZWW8XuWQX3xD2yQYi3Httf9ZnZ+NnIVNcD2GPSNDsLdMzLQMQdVts4WS63sVEYIm6+mbRRvlupR3ocFrXOefcFuuSYd1RZQUcVkOg95ciilxp9r+cu5emrbXeWVKmANgllLFWNZsUU2XIfnacHqDNEapUhKjn5u1VlkVv8kfiQW+iwIki/j2KknWiiuFpOvJKNEO8vdl2XOovlPe3p+yG93RVqXlgyY="
},

// Giorgia Agrimi – g.agrimi (crucipuzzle: medi-2)
{
  id: "a6a21e29c002686b573c7693e50d24839b3ca927ef68347522eee7f59b8c4670",
  sale: "7gi0kVtZiL9189RxeqGDLQ==",
  iv: "5omWo9PXwlruydnz",
  dati: "TSlErSdWmGok5kJne0FPXne1zax6Vqd6sloSX0XT8wDSUZUFQss7uWrkeQAdEfO/xZ5Q/A8eQ0zGYnX7nqBrOmUVRD4B1T5baWhYmxdoNLQB50zOvO3apJPwmEKAQHXd1Lx9b07oqjza0DhI1FV+WuwmLc4twNnFUtOVQtbvZN6FkOFwmO67DgeehpT8vdNtSTfx4MTvN6C6xDeYCRu1BZ7hHONXYbp099YxHVcELRTGrp/mUe7WFBpaj7bN0rSu2XjUWITetbo9Q5WMLNaa6Qf0WKExJfqJS67Ja6n1rPhzPICDBcMUodqgbv2Twykz06Wkh5jh5OXKbTWA8Kiw52ZbLoUJjn22KS9Fa39rnEipzzv6DeiHnxq4rkRsvbIJICPs0AOC"
},

// Zelda De Marzo – z.demarzo (crucipuzzle: medi-3)
{
  id: "aef6092be28099d18f7766797837a4418dba5e98a61fc829cbb4234b9dfde600",
  sale: "WmKBStz4lquIuKJTyOaoPA==",
  iv: "KJOHyR21E4xAWEcD",
  dati: "+GAoxvDQQUmZYCtjxLgn8V9n//3kVDw0Jd1uISwOe/wdj/eIew8vPNo5Lal2NM7NAV5utTAT8JJrTEEiO6ZFvPs/DuB4TxuEc4hWUF2dBC65UO1vm6qGMicw/pfq/1WIeZ27V7vVTVJiIeTvPzFn7pLMNcJUad/lSj7w+1DIEdAN7dt4Z15OOFRWTMcrpM6onE4R8Eite5uQu/qXtByhWoWRle/jpxh5c7qRavMrzuC67+wfVZ4kO5Z9+dcCJ5q69mgADaLcvLmGvgBo5SXYtv2Q1ZrfNlLvrPXZTsmNycKNf2ZEI/vcxC0fEc6Z/1SC/lgqRtlp6cGUtPla9Z+VKvk0U3DArzWLZvJ5PomSdYonBFncMGFdhhmPdAFJFSICM3NgwVhyQw=="
},

// Roberta Diterlizzi – r.diterlizzi (crucipuzzle: medi-4)
{
  id: "3719176f3c4104240d691cf3f32b54a43e6cfd9a22313c0cb6f4fc49bdc1e71a",
  sale: "qnvGtez8E6tw0ldIHZUFLQ==",
  iv: "gCTBj8mzupv5syuK",
  dati: "EsU0Mz0/7jv/k/31qRN53jKJkXneUokNAidxFWTMnICirfN7DnUVi3OYEGUaA5iVw1C6mJHXtqSPId1BQ1FRfPIqneGGMWF/wxKlZ4iTWk7tKEwIe7pXJPgoMGpU7IPNOlgAMrOouxvGzrm5xNr8xcN/ZjwFggQnOTTFVr0mQcovl9wXYi5vsfF5/yTq4Zshtyiami1lls7SJxlvjQPIcZSVo5kg4v6f80qU0hJwIqw4M7CP/+j69JdBlYEBZLG6DScmbfZwjoj7bv5TT8IKRWpFyFuzUmwMVUMR8jALdCjWooRBz+mL19vePOlgT+BvHD9v//VxvLHB6tS2sD40n3Ae3/by80f0C/iR8hxJ5RcmZnyKZR6yfxFLgnTJmn8cmhCF/T2Ih8z/kYM6bSM="
},

// Marica Maria Silecchio – m.silecchio (crucipuzzle: medi-5)
{
  id: "2d0544de9a65aa2ca2e0d00f3c0e0d73f9cb75a3ede059ca4b64343cc7c1128b",
  sale: "xavneLAF7r4y96g+t6ohSg==",
  iv: "8IF+DbBtw+dr+xmS",
  dati: "Xcg1bxC2a1hggzrDhA4l6EPSoL0Q3rHkp35HL0pxs9Ne4nODp5dy/bWPBZ3ePpIVtJly/ycmWFC3U8zWM6vy0/Sk2gZU4Xsft38ZBPLArP5u1GjEWYt9/1FTaNmbGdTfnQ/naIoToo5swGoBTqv2Ottm+OYMCVtqJCjbDmHUlP7/85DLmVSt6HJGtv7xg+CWSD1aO4ikx20K+9Ax+ehiaOrRB26nvjnRlQu4il3jOdSDeDatjlCoDR+kJR7efsfHUI8ET9iV5gZLhpYEBTb8KWDc7VCPxEHq3LWpMDs8dEPJ41TwJZz4XnJGxe378BaiCVAc/k/JJmI1H+8wMwt4xM6E0q75YdaHQABnUN+8GISLLX+VNSSelnp/SLS7Wq8GTxGykWDbkqCM6MZx0p+qrlE="
},

// Lucia Geruzzi – l.geruzzi (crucipuzzle: medi-6)
{
  id: "11b83fba62ee1cc1c70b725bfc206246ba458fbeb1c2d29f63f08ed3a98d3995",
  sale: "vO4ZWLJhpTkoZDGxjFab2w==",
  iv: "W38X3XM2BlyhmREA",
  dati: "yX3cYo4mMWPvVJBk6xU3/tjCC/mkahX8WXfDlJ8GbY1yGUSQnr6cVyXkdYtvYoK9DViAIVTcbd7vUsCipIPqgnliBlGp5yFeXbVUNuwXImmzk7610x0nc/ql1JFxbQe5H+pteJ+si3ifaTHc902h1/cM7ziZdm6t6v7EZw3GDCAGtGitE55H+NU9ve0SzfP3PuBAyY3y7RgnTw8l4bpwzN/7XKF8XeYmsr6+Yuz3yVPfh/g/WMYu789zel9EKmqaVDK+7QaRpBMI1d7JWUqkaTVDqVxgq4mqF+vMcQVRg1BYgZyXz0vzg5vG7MBO7vKfkfFvn2LDk4z1g9XJS4Rmldv7YznNUqSr2vLbj0+uRDwwbwe6wHksUjGGBcC4XPqE5C+zRAC0"
},

// Rebecca De Palo – r.depalo (crucipuzzle: medi-7)
{
  id: "e60b49624a280331002be4909f8d0faaace5e2caf902efabaee527446de6653f",
  sale: "5Nv4+CAA5APPxzzukOayfw==",
  iv: "Mmg3hVvcAXag+TfL",
  dati: "RuJjGH/moaC6+emXr2VauRxRtklwlFykx36a349kPXKfOWrs4f8LngTP1x3LTWg2co39/427vaSU2O5Ui0RAvYCTRGA8a8GdS8b+edv1AZ2vBHolwx2wEPu+ixRRFVxfQctx621QIzNPr7Vodrb8VqnO0EGIVPRMNVjBczPPiiT73b4s78aks+9WtOfGALU9/gMpkDENR3RuGu8PjxTVQ6SyyOAcV1SpUodpnqwFmPkadj8fHxBbPSIj+e2ojrFtZl+TmrKo0pAeK/qCH8rF+GsxMC0+78D5T0kNHLPKjaLzXJRN5XFvvXixAq0OmU5XMHyTMyLtTdkEZEvpDx7vAkNTJ+xg06bPybuS72b9D7WBu6irJXRovkOJZZOhZcuz6CN8RVw93w=="
},

// Aurora Colella – a.colella (crucipuzzle: medi-8)
{
  id: "aee2ec12f04696e01466d06e2d69b7e1d6153d3bb562e3d2e0a12332173cd3a2",
  sale: "ByTa2mtWdk9KVccJZlYtvA==",
  iv: "XZShzBrOxWyfngua",
  dati: "xtguxEYaSCor7n9oop0YVHEPkCXszGndUOxoRGcNpl7wmuyb/MakpduP0o9Isx71uS8Ob5khdYYdH94ckjQXnJNpeHjoZ8bAqjGggcCJw1xwctrGYveWzSq/bMCmo5aIh8FVMNVgdeAUYs3sNR5l444F1I93zwvc1b1FzZZLaosEA384pCj2W985uw12gmE3Y9xLalSPSHvhUV6S5D6ZT+98zp6tHsYMEA4agoPH+VD+kCN09fKK9oCoPh4/pR5o7wAnVJar/cizWz20C4+dDf2gxqskLfxGGjEU1gVqF4ZXVFKAzIPzYkAqFPne5MUOGksEWbJLPEHla7Vg++DHzL0fPTostWi3FdqKguYx7LZa5xP5/p5mQa4a8q1dIuwDWMkgYsRm3A=="
},

// Giorgio Andrea Medici – g.medici (crucipuzzle: medi-9)
{
  id: "753d3b0b7e736fbc61be5a57daec296f0ca059d9b186d4bcef2894e92c0b85ec",
  sale: "diZ0wKwFre+ow+0jObmgWw==",
  iv: "6voOUEs6ET0+r08U",
  dati: "t+V0Buezd9OdcYHrhzcVQGxNH5vN76G1ai1z9KBqxe/Gp5Eqay7QyJmubxDXOgJMoZT3E+i2vrficfjiV3duUx8gCaG7I65DzVtvUk+6ngYwZ4gjm3y9yb6+Q/xlRwtfG0nBih2RNIbdp462QZbRkEzskEakqL/6tPav4ME3sIVjTWYZOQrAdq56TvUBkzfp0a02N7zSNcfHIDTZ2qhKomaTCRMfriHt43u+SGiskpvDw3pyjTJUZ3Xr5Tjnv5hDfUl3sGVCiOLtPiENM15xTJzdLD8vvFnhwNh7soex0R1TcCvnCM/uO8gCvcGQw8YlBoDLh+eEHxh1eTeu2HUg0tzgijnyhF1NF9Jn+cgvEZbm3co/L9m84J66ZfiVSWRr3B7IFbSll0nd/46Axw=="
},

// Vittorio De Venuto – v.devenuto (crucipuzzle: medi-10)
{
  id: "d131e44f698e599656aa98fa476cc0f39e188b4621f7c7c775d584c89a923517",
  sale: "3P30fup7zVJNxrWwUjpHjA==",
  iv: "Ysto7ZWatbpOeRd0",
  dati: "kYqr3iWLJWP2R8xKfjzUIaxicV0gIkVhhKVVX8K6cY9C6kdcngUxm3KrT/880V7a0Nc5sIT3vPD0j3w0Mj/FsYFQMmjRTH+DUIrCpq4ysMKAd9V5+NHx3V7KzoXJtxET9KDUDNVklHNk87V9FahNwJ0eww7KI3FVDI8ID+z/0iOjt0rX40OlVO4PqhyAxC2lTSgnQsxxhyjBUESO/Ypaazk0hJZxq7r7C2G6G9+FOyy1Dt4euks2L7ez6nVXu/6Q7kdxym/BNk0fCOjpLiaTGu1I3zS6LsW1EpMQVWvJ5w/7/ReuPRWMeNEKdyN3MU2/7ZWsFePnkhtBT76t5Hoko0zTrHKZjHRvyfj7SGfMRVHbT9HqFqha7AmIcKacpc8QDId2UoDTeT9KE6N3IA=="
},

// Greta Iacovelli – g.iacovelli (crucipuzzle: medi-11)
{
  id: "3d9eab24162cca1d1326ec5e164e1db222ab7008890f400605d30895b0dd5d15",
  sale: "phoJo3mwjh/Btx5nGGlz6g==",
  iv: "Srgi+QMxaaOiEbrt",
  dati: "cYQPIXjlDJtJzp9BC0zoHQe7MIvAz7+NefEly5AEwqd/s9TmflTyIAGE8DEJRMmw+X6kq23dTRsZhLRSFBYKPSZHAReKIRyckEiCt5x1Q3kCYrhC7kJwqybMvoY3PswkYF0Ip+fAXcOviZnCu68BZfDqYN9pk2uX4JkKB8UQbUZrfFrIj5tPaezhW4XKYmrV9qgw+T7I0iLXRME14V2DtN7wFPJHWCZQXfm3G3sJLxOb+FFwr2WFCtb9hb+mmuRRuaECSaqIXxpcQWhZJiJPiiFNLsUcqczP6E9XRo4Hj+j2UlDvQWW7/Wj+GZY6hU3nD/Lb19FSx1Mi/I97K5zMCKVH718SSxTG958e/LMZCmq3T6OUK5hHhuzbXLqLIELVxi5EUagrLVuYNbs="
},

// Francesco Pasquale Cassano – f.cassano (crucipuzzle: medi-12)
{
  id: "6c29e377fdaf4ebd28bd3abce01b358c9c6490c4732b8d9997b26e83f9b0d9a4",
  sale: "lrq+4t+dJndVFIbLcwZ04w==",
  iv: "s/0FgU9Om6m9PX8M",
  dati: "NERs8JNBk9rt52ILGFDvJOGcxTEKZCVl9kx/5XS8r4Z+q/MdOCeLEtfhhSdiQsQtA1Gt2dglwyqTnipHnpU8jp2Zwp83QsjkGRlqe+g94cUfTNzELMq+PRQ8znH2Mj8QcmbB2NKOsrf1j0NMiRuOibcA811JEyEphisd8odKs9wlFLh1Y2EHVeGRfn2K0CiJaB1Q8CwKTrPXCdCD5wTlRuctq97IDHkFempetSXJ7ZVTE/FTuFRejDsbtGDjUTpiqzOmx80LhVtQ1R3QCDEX2Z4sw7brmADvZlLmAxygW1wdNBTn2pmojbkdauC9+LH2gI44ArckuD9xOdYCE2M08JXqlY9alITtKt+xVNGajDGLOLTFEqI26Y0MJBq8Fy+9cLOoZrjPCC62aadAYpYTNU5cCow="
},

// Federica Maiorano – f.maiorano (crucipuzzle: medi-1)
{
  id: "5f52678ef2930aaa2065dbc127b11223a3544d76eea61755f1eadcf6bc10dcde",
  sale: "Lr8ehjOSQkpCNdSBNJKESA==",
  iv: "1X3lIe68F6anlSnt",
  dati: "40UTg8go7fGofcDL8qev5n+tKuWsUJevsD4/iar/HFr4C3iTZ5XAQYH7RqBFTqhJwmV4ibYKmtU6AYSfW7fsPP8lv+KtQGVTjv5b7OrPfvoR/adtRiTbXLlwl0f/+er7jktFvoTrcBRX6YrNV4Ui3sJcuH1w67PpT8VhHxnvhgI4H57yaBdSmDmajena3/4dgmG0xLqFoG61e7sCUFjDB62syM6LnVau3gYAsX0CQDrKOgnfkeUqMLKDopjg6f44bFHB2lEqG+ZnPf9Bnqa3dyuFDrFGxbgj8ZSiqyAPS1P3CZb3xgEDOKUDbjroDleGvr1a9z8YztESG6WDEp9lmNl0PKkHPLg/k40hPopEo9iCkgSgOAr7cgb4zflPetSyIp1sh5TWEUQGvSI="
},

// Roberta Molfettone – r.molfettone (crucipuzzle: medi-2)
{
  id: "b38206284edd6adb01a957bddff5e1a8bf980b0f93e1c2d3b12ca22fed4e1548",
  sale: "CfLGKZBlElxvGAKsUT7LKA==",
  iv: "pUPDQDDXjoM7oWe5",
  dati: "VQBlfCnA2mMBjxaf7R3vQamAkSWOII2zYtGBjTW9tm9SvJkxRMpbtMhlMxS3wq0zRvkJTzgdl6Hav94q2Vdus4r1JEH64FBmhwcWboLmerQZlFHZJHBQCBZi+O3/b8S1fZ+mC53L/sYta526EMA18ApRnvdDphzcLeuyMZXmGE/EHntU2tBscZSP1+GA+6YoYHS9TOSSEhJaf6iccvN24a6vmP/sck/TPR5hLtdk7mK/n3jVKweBwyslqVfOMabfWhMdbyRB9WQO6sFBcX3KABEaRjl4U1yQI+CegRyUqryCHlWVtvv81+RpdzB4KIERTAEiZ3LBosAeBRJZdgddJ00qJEFcRs8+x6qgLzXJkcNCpCYXCq8K+/zjJPxpC+XmunVg7n1Et/DnkYBsvSI="
},

// Giorgia Squicciarini – g.squicciarini (crucipuzzle: medi-3)
{
  id: "2e05e628be95496d2dbf75e8f1e7a06ea036ebe74b37f16b4ba8dc5ca75a0bd7",
  sale: "sWVsiPD821KhRWDHzi8+eQ==",
  iv: "P6HMys6P9/hxcrun",
  dati: "wcjburJoyBBXHdQNADwxX7bjLMDhzaeHa53ai6nKfkcBfpmIzKXa+zqZH8fwrdxlJv8GErNSNmhD6gu+2DfBxByF1mbiBqZuRYC3Jg3Dw6nZ03+lI1IcaoQCjfAmOtS2eWJaHfIhNEOM+H3TaWEhcgKlZLK4meQGYE7fSxY2mGxwuprAl7iv0UmN+MBN8t6REKhMRvb7Ylyino1aB5/MEPPsbl2qpgNUoTN9GSRTqDijud04/vwKvU/0yti+2Fy5O6jirPy3DE0aCdXcfPEOdtYkhM/fzBEFrBPeiYQEiy53Di2/0szedGs86HPc5LooiQ/klcXkiwGR0OMpRY8vyOaozuAX36XHkZiOieENqpRl/mRaxNIqZeFiGgIlMCWqaYvira3JZitwHP5ASaQ9y5kM"
},

// Rosemary Bottalico – r.bottalico (crucipuzzle: medi-4)
{
  id: "a520c6837f2c41d0e1c3c247147a81e5fcf76d09296a729f8a26c2728105ea27",
  sale: "mOULPcFRoO4K/YjeOU/ilA==",
  iv: "P5qL1J5EQd2Rzd4c",
  dati: "SwC/faPYBWstdmbzOeuokOwxj6M4ApHtIuTV60qtDon3Y5wAqW0eY4T0ZnlY13NBsQdNT0RDoZ/Om4oPqgZYvQP7Bt65odsyVFzPzgJQWldcboWMtBJqkd2WUr/FEzgoN4yOdqRdvhrivshfTUsJA0JHvdGgqdm2MTSNbztJBDz3nakd86tYvm+pV9IirAPSvBvf2u1lNVZcRAwbUvznSBgcjjA6YXyZnt0kTglsbe9pEenTzHE3WMYkqA/aYwk+YoyZgsa7C+x31nt4yReOhRVdP2fdktkTEgS824d8GpRBSaKszMyzQxgeERrsTenzjIbuSOmPD0DrFJeFdkotl3PiXnfXCAKDBDgQuvb8nbZ63vQ1F1lzhJ2BIWCzTPyVDlxtahAuOaXr8Hf3lw=="
},

// Michele Porcelli – m.porcelli (crucipuzzle: medi-5)
{
  id: "6fa6d1b77daf4805ae567fac8ff521f5fce0876dd9cc4943f0277132b08c8223",
  sale: "sjmg+gWexPJlkqKjH+0ypg==",
  iv: "GuyayOvpDYpm4Auv",
  dati: "bsl87Kl3bWEhphv3GMZUpH/j/Za7DppzCYc/UsV2PxvkPtWm3gF+3/HyeK3dNMgeqqQ5IselD9rr6o5xIjq+XyiG3KYfn/KGUG2HZLLD6xB080+TABm+Jc7Wql9UXSIonq2qHCAtVKNBd31s5FolPXP8fLYe51puJvTUrutt5i1moSiIsxTTJFmQwazwL+hR6NI5olYTnt/mGW7CyK5P3SmKbaku2QbgZbTPGQhbE3KsyGV4BXM9eENW6+f/t/3gtFawEmN+NglNP4Yw0sxoZxu7ALzV39E1pLhGHulzoE0LwQhEkOcAfCDWC8rk4B/wzRU4OMvRJNsqeRT5hnyhjvvdAYzx3MjLaGMYix1Q0S/PKjdI7C5DJJ6swzGu6tBCwcoq0lTuCiFKeQ=="
},

// Gioia Caldarulo – g.caldarulo (crucipuzzle: medi-6)
{
  id: "a3b8c5d9a5adec49edfd82c4b7c93f11d10274ba42966db4f764a0e5cf2f484d",
  sale: "Ty2Zt8f56ufOwtD49QsG0A==",
  iv: "M5614+E51u3wi9H0",
  dati: "VGdQZ6b9yqIM7vA+cdXotbEInl38T8xzM81zoo4d8jx59QNYhD4VHLAy/93qdfDKhiv80K78cOJBf9+oGhQC3KaAipmx4rVrsAVzTbfJKgKjknHG17+cYc0PkLGCxHjbeJSZiRERRlU1WLlMcHrCk+nMAy7MHFEt+qxrLOHweAGbUjQPLn+xopA0Q8Jc+F4T9fLGBOCogGnPcaRNK62r2ortRwjFeEFVO4KNuJk4HVZkAfsFteG2GFb/Mv/34zzO2fAx8HV5cYboeHsnh+QH5w6AjvkQpoFJBZ1lkJzS9Zik7ULJ5bA0mPMKrnH2bt9FzuWDCuCwW26YclUJ4sbySA8YnxaORxBC7lK9GlVCKtR9tnwe7Hp+e1Sf4Z+VdX9tTjKE8K1kG8XT6g=="
},

// Lavinia Gaudimonte – l.gaudimonte (crucipuzzle: medi-7)
{
  id: "af022cd6f73b81179e30f14516769f2451b7c4a573c553fdb2fc2e25534686da",
  sale: "TPx2wAogm1JkS6T8KW925w==",
  iv: "LQKJapO9/hkFBqg6",
  dati: "j1mEU2wRNsXKpsACQtv8mUAqzHd+pjXMtjVkw/Xczo1U9A3kQkGZVWZqqkeVw1icSQkosi46NUZ2N7sOpb5oqmWA1Y2dJhQTPlItI+/NDb4l5eihLRJnlljuhp+YxZWYyuKUB4bfaHwlM0E4IdR3HtdVsZzTYS+BJFxzsUCnkpAQYzfileSKkA+K6pHItyPm951YDxqN8w3sl2NqsufDM18xw+ErgpXUueL7jX5EGr/NfSbbKz+hV4YTDSmsgQqRQB+/z9r8GTXf/XKXkcx4RWwXiGWss2XicOd5FjLvOnNJrdVxougZ/7qw++AgHqCxP0hEaEw77fCo8DEp2qd4AWUCT0m7PRVhiZsjayI0diEGFqJn4bv40RFThnMtnpVNqUO9iY84KKQ93/K+ARk="
},

// Alessio Giuliani – a.giuliani (crucipuzzle: medi-8)
{
  id: "db6f97ce460d0f9f4647b692b64007ae6643e490d254aeb30bd6b8b070b35689",
  sale: "mG6OTQx/MPY5/TJlY2+TEw==",
  iv: "B3bvWEIIF/4Zykf8",
  dati: "fM4DTX8xdwla6gGrhsXX5sRUW3Tjl1Yfu+JLOyHHiQmWF8HZgyA+k6fPAMDoC2YlXga3l47vhoHyKjzdZ0JOVSKCF0j/fQHTXQ0CHhXOytFIPj4tB+MFjZ8Cy/1r4OAqqzJY10XaP1zEFzEWa0kvUFG907Sus506rmiGQd7zFpo5UorUauB84AIPjroXgKzT4oLy7CYROR4hMDdUpn5Lc5Q5X28WKssIveNUy52wQ2dV1OFY8I5A/thOHIF2nSkzf7v9LP1+P126QvFGGaMaApouOiZLRpTU2uEUG338ivQ4JKE69c2+GPsf2+Z4H3BUPFgg+69DSCYX2dqIYcm8dRq48WmHwJUNX+pmQZE9OqG6yP0Sgs59iXCREPjFKpn771gitLw5wpo9OQ=="
},

// Vittoria Orfanù – v.orfanu (crucipuzzle: medi-9)
{
  id: "7432dbbbaff01a75c113c2428363f51afa2d91ed3dba034b62af0e4bad84af71",
  sale: "Giz3+1cCLjtZIGLmSvVaRg==",
  iv: "5VDDgIpeaEfdIkBv",
  dati: "I7cT+CQJuaTKmcW1gmowv832zlGwvK2pkbaCh/JdbTo9wZ1t813fINouXYSBiNHRms84xcE6N/ePK+CnRJQJvpZbsd4IS63uweuRq61ecnpy+7silqSPRO9TAEfihLxTlgx2nAogmSrWgMADTtp7iEVDOinA8J3rLIGNo+0D4oiZF6dDI4umQ/PXeoAxEqxoJrVztualrM1j6Mph6aSfMuf4LG6chUqUZY2hLxHjj2MhmIftBcwh3EliXvLJoRXaYYWHfdunvXw6Py18lr0/5V5ode02GWLFQc3hGI8c7Xje3+WqzHQ6awcFMKwpH3bDhYeSwkS8z58xH39ZGOpFF6BsWVpqEfaYOTpycREvX7BujAPDGDPgTVWX0pIyv+yKzUwGBLfPWIc="
},

// Greta Gonnella – g.gonnella (crucipuzzle: medi-10)
{
  id: "ec658373aef81dff5dc49cc269e44cb6f9036e58849a37af3d30ec53f8aca59d",
  sale: "QiNUn2tjLvySOnylzNrAug==",
  iv: "y45HejkWHnFmj+bj",
  dati: "942YdwnhBfP58fZfSIiZn3oH4Gw7qmEGY6QVo0xz3nE0NudDNWfDps5/WIX+UqrdvTsN4vNMDX1p3JezAmBl7dcBYKIFhu92T79YlzQVHO3POa2Wl2UIvDYEHDHY74o2Gkr/sihn4ddUbrMXeQTivJxvPTq5NvGt+s++XVCy/E3ATe3AbWzmkzhkYccrGQ7439bol/KhhGLUJjPdvT4OOmSGNGzsT/GUMhXPAUjj+e61UiSVmB6JI9xf0oDC7hsam3bXGJQgNv4sbGe8HFk3p2VnBRLYO8S/T6HM6XQyS2zX5teGjX5ODjYt+giTncunXlRKVmWnBm/BKSBVtbjgTaR1wLK6mQJ/6j60dqNzoybATzETC0qyCbMAhsyJ8LwHNvVIuBNnLoWg"
},

// Daniele Gelao – d.gelao (crucipuzzle: semplici-1)
{
  id: "a408c4f13e05360e95a1131f23e3bcf26199186de4853adb698370e65f1d137d",
  sale: "SghWetGUfFzgpguSAT6+6A==",
  iv: "Z0aEToREgDYnCZ1C",
  dati: "IwBLPqMKvtfspOJ0/sncgz294k2l3pAU6z04OIk24jE4gyRHeK83vw6jRSAANaAZl8vkUWx53fLWveKISCl6Gp7x6o9idN86iziufGoqgE6HoQzfZ1jEqp9VQEvQNue+nCIYXwnW97HObd36TVd/9Wc3tth1lS0we34pDKdWW51RemkbO5/Y1gskUj1ui/qKMPkrc9QJxO8W5KDDsqFiUCJdEBQ9EhHVvQqo3KUkmncWbX3V+oy1l+nytTffcVcSQ80n17w85k/2vL6D/WN2dQwFz3iZhXoVaWPUH6m27d8X2h+bHLk4shA8OxS7pKqag9D7ZDjqDqHOl2vWs5CVj/1OF7yxwogLt9iZPIzAnUTINpRWJV+u2iP31EWzcRmlypitTWaCD5E="
},

// Matilde Giardino – m.giardino (crucipuzzle: semplici-2)
{
  id: "3d9cd511b662b3e5214a34353b658279a0bd8b058b12d7bf9e03a0ddb4360a86",
  sale: "L5VIoMxKGolmmGmsSh7DYA==",
  iv: "yf5UERtY4T2FsQPi",
  dati: "C9/YjPxmETW45lDOqdrvG3sPNqsoeFEiqQFTc+Q/OKhjIXgA0syy3nT6QXc/5GacX4hTsxWZUcSDdAiOI+HeXRKXrgn/ca1QAj9Z1vAXmSBgcnjkcOPYc3utKLFUJl4+/8QCJKamRtwoWGq8Em9LRsdK9k5K4D0DPXzCFOlVy6IZTU21HXmvkXwHLi0oPKOeZGGFmXw4zrQlcK4rwov9WbTB11R3IjmIYKqNEaAhc8fgAUZUTAzh/Ja2BwVwE6pK0DA0J3lpHUqTwhEn1g9X6LvBeI2fRoAvz4kPcvXG3hRnhgHvGPWTZgpDg0YLikPCzxmQa5W2kn1pKjNI46VOHPlQYqg7n1NEVCxudfo27GPraCnFK3VCoT+7wAlM0Nq6/P66B7WUDGttUtzHbAs="
},

// Susanna Volpicella – s.volpicella (crucipuzzle: semplici-3)
{
  id: "bf7af45574e67c671765a6dd3b21554d4f3953c7ffa55abc75dc171564efb57f",
  sale: "I6jBiWioq8UKxvN6hLV6+Q==",
  iv: "vO96YeB3YK3e4Vgh",
  dati: "f9z/EUvvuAER+D+dFjOBwQTzFvjMkbzDQuZSUEJ1EJclUVSsziiOFTSEM+VnYmBx2mRrghYUWPKgtjgn80S5DhndL9kfrqQm+QG5vKgIkV79mcRMTCLjAhv/0raB/AVnBHOvB6oUmrSMpa2CtRvdozhiP0g5MYy5by+LslI1+uPYkeoU/egPNA0O9k3P5qFWSQXLW+d9yV4JWvBwWVbWegf8sHqJhJFl960Fp+ytaTzbU2iTHVdOI+wMyMz9qFV2xi3txhPBYs9BPvhDCX2a0k+bUCNClbRHY99TDGoif+mFchjv9UP2geuZyNsqlo6GleT2twA44iiISBzz+Va/W8Ouv5ZpzsM3n2VFmDvO07HTM4UO9Js6fQ9i74yAIaNdKxa6oX+YvYj69wOSnjFyh92e"
},

// Alessia Attolico – a.attolico (crucipuzzle: semplici-4)
{
  id: "aa204d7933e55915d97c013755824ea6fd2ecd52ff371f929cec87d4083bc2a8",
  sale: "21/APO6IwUIYzzH4a84LAQ==",
  iv: "N1DNDWNe/OaD0WEJ",
  dati: "kb1BYvjqyJ6+KvgS0hwBsh7Dj+lJqhjSkVEi7JHmHGTIwNEQA7sNjNxqEqseavhTvMULxeRVF/wj4rtckY7kquaqS2J80dVAUiXq6CJjMOc0SxsuIkjnj/TmJIp3J6k2rhlfSMjnzsJvDlP6dUyVf/axvTVJFv7qAn/9i0vlRJ6y0QEWZH5FBd8V81Y+VZ8sntm+6WtiOkxXH2IFuPOOAY2A4CBnFz7ZfGO/BVMiFlv0qM+Kt7zBfoTK9jgQP/LlOebCJHtQEjt1Zh/KxKAk71KLiL6rDufLBiXzDXcbk1jBnGvpoY+yQHISK+ONH7kzhGayewNqrxlIh0ebxhnd6cng3evG01AGcujiNY7YYtVVkgIcvUMvHKpJQEkc5gIq60aQWqCTB040reuTxfs="
},

// Michele Milella – m.milella (crucipuzzle: semplici-5)
{
  id: "88f5316566be2da91874b153ae05300560a4dc3a68f2dc68041ed4be487de711",
  sale: "bD3QwEgGVTk/Zp5sEgI9Jw==",
  iv: "jOtqs02+fY+UYzux",
  dati: "LzfHyzHRBcapktqbDmNqjpB7cC10bKSJga3NYH3BB1JOulZXzbx0VDym5DRsmF/y7bzZhUViSvE0/EjWMp5HASYclxNiIMv9WMBCLuKIOl9rCsB+wgiQXrxTGhlgxX5B0AN8itK+4A6m5OAYHmXocsE1V7OhHbb1fesKQQRxmtn6bAoXZV5/dfrxr+Pj1jDZZoecB1BAAx7Avv9UV1uL/KYtRe7AowWoJvmbvirQT088DaCHhAuyC0c284CINhFOrN9o1TCGePX9ocjXZmkM1xpaHOj7Tp9h3uhzAVydS4FcM9gBiIdHUNL48rwm3dgJ7rWfFvC6qy8g8itEPeM0PsX9Pev3Ooy43BVnFKnTqvrv6XZWhoZeNnYeCGWiR9+IVbkSsAZwAH5lQA2v"
},

// Vincenzo Mineccia – v.mineccia (crucipuzzle: semplici-6)
{
  id: "66801279a0bd93364af9d9536865631284cc9a8d189c739cfc12df474fb7fe48",
  sale: "DVHzF/PIZs7tKOzG5lduMg==",
  iv: "Fd+3GBJrVkgy53LK",
  dati: "CjYvaBUigfloUB8ncmzAwFVnEMcIneaW3weEJ1BJJ/wFWTOu0au1owJ/0Jv3aR/8Viz5q5pUM/HL7Loj9uOQeM7ankcaFr24qK4HZ8+ZvObw0V9YuU6ChXmcGFPoBtfFtN8PQsMScJPuGDJqHcze+52Aq/RtKG+4TO481hI4WQh3j7zW8THqnuoWk6z6lJTEHN2BRQHHMKMcdzJBe7wEC+5kyrSOY7fbr7kx5b0OrR1bJBZReAbqD9KTpQXX2DeEmnrZRBWq21coi3n3FRU9Aoz3w+IQy+0TxNRbDXM3Id3nLizlfk9dOZpzahyeS3srgsix9+CN/mxnVE7d0FZt5H6bWbP4fz1GUn+XdHuMz1LqMu+EMJmCYyxmcJgGu70LDZLCpZws/ozQC7GnH+/i"
},

// Nicolò Dimasi – n.dimasi (crucipuzzle: semplici-7)
{
  id: "48cc820dfba31c0363247e3761116e171e42f52281237a23e2cb026491995924",
  sale: "JrTE/thVBf1dgbIi7s0AgQ==",
  iv: "bapivkkT2jCDziSG",
  dati: "Dj5E6fsGnRQk5RYVrglOD0uv3n6MSebtgvhc6dGc3Y3R4jv5iTOEdlY5P/ak9oFLj73BhJpRG4sKTAjEKK9XE+BNhJsfrCsN/kqXWWfFD4bwGzND4hube6jCj5xT79J5N57X5EK8oEzoIg5WX/nAm7fukHxLEzWozcURGha9XGNyU6Kp0omFH9BXFk+1d+wUw3bb16Aj2SXzaeSAzUSJCTVVFT0h75YYnK5x0v5vWgV3CibhTOZCTjs0AH5z6ZGeZv82oBAQCCDa1YQUiKr/+bP7ZdUHK32BGTXYs32zxsfW+GzE7UnjbejDVJchpEXZMRG35za3k7mVx4pk+UqnHZlYiocvy39Oo//vVoTu7LHj0wrT+qx8Cq4Ib1QYpdFntIY5X+TiF2KrHg=="
},

// Alessandro Morra – a.morra (crucipuzzle: semplici-8)
{
  id: "f9701712757aa36d111f86d4a30614c86fac9351a384e06e59a3b7ac8313b3b1",
  sale: "tugxpYYehZQ60tV+joGwnw==",
  iv: "46Dao1HfHHG3/y4P",
  dati: "gCgjReVXmAc5RrETQEKoN8i9txwUDAP0PupeA54SL9lXidPLf/Wdjf+jSPemr3eD8z+sDxTjjtLFQH7NucSIqr117/3XCK5rzokMzteRIezBRvDetGAQ2WOsidJBlr0qLcHicv4L8ZFyl3tewSgXQIjeLSP3yV2Fm62mnPfdiXdqpY7hZb7lYi//fOeU8iPxJ5WmiYIxpANZNegR0ik8zEDxzMMc2HMT8dnwpdV7vVUxi9DD0VxTn1W8KnYWJP9foJErdumyPVelip3fjO5X3eBAfjwCvxx12kB+rndaTvo8QD40r4GgEiMZxfKjHw0E0biOIKGOXcS4KmXIE2ExlCQ2u6WFhP11p7w8n+K4ezL9Y0+e/HfX2NGvwMGxHA1W0LM9t4265M3NOZY="
},

];
