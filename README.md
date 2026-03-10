# C2 Snajper

Lokalna Chrome ekstenzija za automatsko biranje i spašavanje odgovora na `c2.etf.unsa.ba`. Dizajnirana uglavnom za biranje željenih termina grupe za vježbu ili tutorijala.

## Upute

1. Koristeći inspect element, naći polje `value="..."` od željenog odabira. 

2. Otvoriti `content.js` i promijeniti vrijednost `const TARGET_VALUE` na željenu.

3. Otvoriti Chrome i ukucati `chrome://extensions/`. Uključiti **Developer mode**, zatim pritisnuti **Load unpacked**. Odabrati *folder* u kojem se nalaze samo ovi fajlovi.

## Još korisno za znati
* Da pratite rad ekstenzije, pritisnite F12 i otvorite Console tab. 
* U `content.js` možete još smanjiti `REFRESH_INTERVAL` na željenu vrijednost radi bržeg, ili sigurnijeg rada.
* Svaki put kada se desi bilo kakva izmjena u kodu, potrebno je osvježiti ekstenziju u browseru.
* Ako ekstenzija padne, tj da je neko odabrao termin prije nje (nekako), onda je morate ugasiti i ručno odabrati termin.