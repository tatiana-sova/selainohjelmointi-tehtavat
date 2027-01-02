## 1. JS-MODULE-T-1

### a) What are modules in JavaScript?

Moduuli on oma tiedostonsa, jolla on oma näkyvyysalueensa. Moduuli antaa ulos vain sen, minkä se vie (`export`), ja muut tiedostot ottavat sen käyttöön tuonnilla (`import`). Kaikki muu jää moduulin sisälle.

### b) What kinds of benefits can modules provide?

- Koodi jakautuu pieniin osiin, joista jokainen hoitaa yhden asian. Koodia on helpompi lukea ja ylläpitää.
- Kapselointi: moduulin sisäiset muuttujat eivät näy ulospäin.
- Eri tiedostojen nimet eivät mene ristiin.
- Moduulia voi käyttää uudelleen muissa projekteissa (myös npm-paketit ovat moduuleja).
- Riippuvuudet näkyvät selvästi: tuonneista näkee, mitä tiedosto tarvitsee.

## 2. JS-MODULE-T-2

`const { days, months } = require("date-names");`

Tämä on CommonJS-moduulijärjestelmä, jota Node on käyttänyt pitkään. `require`-funktio lataa `date-names`-paketin ajon aikana ja palauttaa sen `module.exports`-olion. Destrukturoinnilla siitä otetaan ominaisuudet `days` ja `months` omiksi muuttujikseen.

`import { days, months } from "date-names";`

Tämä on ES-moduulijärjestelmä, joka on JavaScriptin virallinen standardi. Tuonti on staattinen: moduulit ladataan ennen koodin suoritusta. Se toimii selaimessa ja Nodessa (kun `package.json`-tiedostossa on `"type": "module"`).

Molempien lopputulos on sama: koodissa on käytössä muuttujat `days` ja `months`. Koska polussa ei ole `./`, paketti haetaan `node_modules`-kansiosta.

## 3. JS-MODULE-P-ES6

Vastaus tiedostoissa `PriceList.js` ja `myPriceList.js`.

![Tulos](kuvat/kohta3.jpg)

## 4. JS-MODULE-P-COMMONJS

Vastaus tiedostoissa `PriceList_CommonJS.js` ja `myPriceList_CommonJS.js`.

![Tulos](kuvat/kohta4.jpg)

## 5. JS-PROMISE-T-1

### a) What is the idea of using promise objects in JavaScript?

Promise on olio, joka edustaa myöhemmin valmistuvaa arvoa, esimerkiksi palvelimen vastausta. Sen avulla asynkronisen koodin voi kirjoittaa `then`/`catch`-ketjuna ilman sisäkkäisiä takaisinkutsuja, ja virheet käsitellään yhdessä paikassa.

### b) How does a promise move to the state fulfilled?

Kun suoritusfunktio kutsuu `resolve(value)`. Silloin arvo `value` välitetään `then`-käsittelijälle. Valmiiksi täyttyneen Promisen saa myös suoraan: `Promise.resolve(value)`.

### c) How do you chain handler functions to a promise so that they run one after another?

Kutsutaan `then`-metodia ketjussa. Jokainen `then` palauttaa uuden Promisen, ja seuraava `then` saa edellisen palauttaman arvon. Jos käsittelijä palauttaa Promisen, ketju odottaa sen valmistumista.

### d) How do you attach a handler function that runs when the promise is rejected?

Metodilla `catch(err => ...)`, yleensä ketjun lopussa. Se ottaa kiinni minkä tahansa aiemman vaiheen virheen.

## 6. JS-PROMISE-P-1

Vastaus tiedostoissa `example.js` ja `example.html`.

![Tulos](kuvat/kohta6.jpg)