## 1. JS-ERROR-T-ERROR-VS-IF-1 

Käytän if-lausetta, kun tilanne on odotettu ja sille on järkevä tulos. Esimerkiksi tyhjä hakukenttä on normaali tilanne: silloin näytetään kaikki jäsenet.

Heitän virheen, kun funktio ei voi tehdä tehtäväänsä eikä palauttaa järkevää tulosta, esimerkiksi kun pakollinen tieto puuttuu tai data on väärää muotoa. Virhe pysäyttää funktion heti ja kertoo kutsujalle selvästi, mikä meni pieleen. Jos palauttaisin sen sijaan jonkin oudon arvon (esim. NaN), virhe huomattaisiin vasta myöhemmin muualla ohjelmassa, ja sen syy olisi vaikea löytää. Kutsuja voi päättää try...catch-rakenteella, miten virhe käsitellään.

## 2. JS-ERROR-P-LEAPYEAR-1

Vastaus tiedostoissa `kohta2.js` ja `kohta2.html`.

![Tulos](kuvat/kohta2.png)

## 3. JS-ERROR-P-LEAPYEAR-2

Vastaus tiedostoissa `kohta3.js` ja `kohta3.html`.

![Tulos](kuvat/kohta3.png)

## 4. JS-ERROR-P-LEAPYEAR-3

Vastaus tiedostoissa `kohta4.js` ja `kohta4.html`.

![Tulos](kuvat/kohta4.png)

## 5. JS-ERROR-T-ERROR-COMPARE-FUNCTIONS-1 

Kohta 2: try...catch isLeapYear-funktion sisällä. Funktio sekä huomaa virheen että käsittelee sen itse. Kutsujan ei tarvitse kirjoittaa try...catchia, joten funktiota on helppo käyttää. Haittapuoli on, että kutsuja ei saa tietää virheestä: funktio palauttaa undefined, ja virheen käsittelytapa (tulostus konsoliin) on lukittu funktion sisään.

Kohta 3: virhe heitetään isLeapYearissa, käsitellään tryIsLeapYearissa. Virhe huomataan siellä, missä se syntyy, mutta käsitellään kutsujassa. isLeapYear pysyy yksinkertaisena ja sitä voi käyttää muuallakin, ja jokainen kutsuja voi päättää itse, miten virhe käsitellään (esim. konsoliin tai käyttäjälle sivulle). Tämä on joustavin tapa.

Kohta 4: sekä tarkistus että käsittely tryIsLeapYearissa. isLeapYear vain laskee tuloksen eikä tarkista syötettä. Jos joku kutsuu sitä suoraan väärällä arvolla, virhettä ei tule, vaan funktio palauttaa väärän tuloksen. Tarkistus on erillään laskennasta, joten funktiota on helppo käyttää väärin.

Yhteenveto: Paras tapa on yleensä kohta 3: virhe heitetään siellä, missä se huomataan, ja käsitellään siellä, missä tiedetään, mitä sille tehdään.

## 6. JS-REGEX-T-EXPLAIN-1  

### a) Miten säännölliset lausekkeet käyttävät syötteen? (Millä mekanismilla ne vastaavat toisiaan?)

Regex käy merkkijonoa läpi vasemmalta oikealle. Se kokeilee kuviota ensin ensimmäisestä merkistä alkaen. Jos kuvio ei sovi, se siirtyy yhden merkin eteenpäin ja yrittää uudelleen. Kun kuvion osa sopii, ne merkit "käytetään" ja verrataan kuvion seuraavaa osaa. Jos jokin myöhempi osa ei sovi, se voi palata takaisin ja kokeilla toista vaihtoehtoa. Esimerkiksi /\d{5}/ löytää tekstistä "abc90100" viisi numeroa vasta, kun on ohittanut kirjaimet a, b ja c.

### b) Mitä säännöllisen lausekkeen osan ympärillä olevat sulkeet aiheuttavat?

Sulut ryhmittelevät kuvion osan, jolloin toisto tai | koskee koko ryhmää: /^(ab)+$/ hyväksyy "ababab". Lisäksi sulut ottavat ryhmän osuman talteen, ja sen saa match-tuloksesta: "15.12.2026".match(/^(\d{2})\.(\d{2})\.(\d{4})$/) → m[1] on "15", m[2] on "12" ja m[3] on "2026".

### c) Mitä eroa on laiskalla ja ahneella matchingilla?

Ahne toisto (+, *) ottaa niin monta merkkiä kuin mahdollista, laiska (+?, *?) niin vähän kuin mahdollista. Esimerkiksi tekstissä "<b>Hei</b>" ahne /<.+>/ löytää koko tekstin, koska se jatkaa viimeiseen >-merkkiin asti. Laiska /<.+?>/ löytää vain "<b>", koska se pysähtyy ensimmäiseen >-merkkiin.

### d) Milloin tarvitset RegExp-konstruktoria (new RegExp()) säännöllisen lausekkeen literaalin (/ /) sijaan?

Literaali /.../ kirjoitetaan valmiiksi koodiin. Konstruktoria new RegExp(teksti, liput) tarvitaan, kun kuvio syntyy vasta ohjelman ajon aikana, esimerkiksi käyttäjän kirjoittamasta hakusanasta: new RegExp(word, "gi"). Merkkijonossa kenoviiva pitää kirjoittaa kahdesti ("\\d"), ja käyttäjän syötteen erikoismerkit kuten . tai + tulkitaan kuvion osiksi, ellei niitä escapeta.

## 7. JS-REGEX-P-BUILD-REGISTER-NUMBER-1

Vastaus tiedostossa `kohta7.js`.

![Tulos](kuvat/kohta7.png)