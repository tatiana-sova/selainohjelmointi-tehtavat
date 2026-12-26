## 1. HTML DOM

### a) What is the HTML DOM? 

HTML DOM (Document Object Model) on selaimen HTML-sivusta rakentama malli: puu, jossa jokainen tagi, teksti ja kommentti on solmu. JavaScript voi DOM:n avulla lukea ja muuttaa sivua. Muutokset näkyvät heti sivulla, mutta itse HTML-tiedosto ei muutu.

### b) What can JavaScript do to web pages by using the HTML DOM? 

JavaScript voi DOM:n avulla etsiä elementtejä (`querySelector`), muuttaa niiden tekstiä, attribuutteja, luokkia ja tyylejä, luoda ja poistaa elementtejä (`createElement`, `append`, `remove`), lukea lomakekenttien arvoja sekä reagoida käyttäjän tapahtumiin, kuten klikkauksiin ja näppäilyihin (`addEventListener`).

### c) List and briefly explain at least three different kinds of HTML node types.

- Dokumenttisolmu (document): puun juuri, josta kaikki haut alkavat.
- Elementtisolmu: HTML-tagi, esim. `<li>`. Sillä voi olla attribuutteja ja lapsia.
- Tekstisolmu: elementin sisällä oleva teksti, esim. Aino.
- Kommenttisolmu: HTML-kommentti `<!-- … -->`.

### d) Criticize the HTML DOM.

DOM-koodi on pitkää ja monisanaista. Jos sivua päivitetään käsin monessa kohdassa, jokin päivitys unohtuu helposti, jolloin sivu ja data eivät enää vastaa toisiaan. Lisäksi turhat DOM-päivitykset ovat hitaita. Siksi on kehitetty kirjastoja, kuten React.

## 2. Event handlers

1. HTML-attribuutti: `<button onclick="greet()">`

   - Hyöty: nopea kokeilla.
   - Haitat: HTML ja JavaScript sekoittuvat, funktion on oltava globaali (ei toimi moduulien kanssa), ja tapahtumalle voi olla vain yksi käsittelijä.

2. Elementin ominaisuus: `button.onclick = greet;`

   - Hyöty: yksinkertainen, ja kaikki koodi on JavaScriptissä.
   - Haitta: vain yksi käsittelijä, sillä uusi käsittelijä korvaa vanhan.

3. addEventListener: `button.addEventListener("click", greet);`

   - Hyödyt: samaan tapahtumaan voi lisätä monta kuuntelijaa, kuuntelijan voi poistaa (`removeEventListener`), ja käytössä on asetuksia, esim. `{ once: true }`, jolloin kuuntelija suoritetaan vain kerran.
   - Haitta: hieman pidempi kirjoittaa.

Suositeltava tapa on `addEventListener`, koska se on joustavin ja pitää HTML:n ja JavaScriptin erillään.

## 3. Message application

Vastaus tiedostoissa `kohta3.js` ja `kohta3.html`.

![Tulos](kuvat/kohta3.jpg)

## 4. Background buttons

Vastaus tiedostoissa `kohta4.js` ja `kohta4.html`.

![Tulos](kuvat/kohta4.jpg)

## 5. Event propagation and default actions

### a) Why would you sometimes want to control event propagation?

Tapahtuma kuplii kohteesta ylöspäin sen vanhempiin. Joskus se on haitallista: esimerkiksi kortin klikkaus avaa kortin, mutta kortin sisällä olevan Poista-painikkeen klikkaus ei saisi avata sitä. Silloin painikkeen käsittelijässä kutsutaan `e.stopPropagation()`, jolloin tapahtuma ei etene ylemmäs. Tätä käytetään harvoin, koska delegointi perustuu kuplimiseen.

### b) Why would you sometimes want to prevent a default action?

Selaimella on omia oletustoimintoja: lomakkeen lähetys lataa sivun uudelleen ja linkin klikkaus siirtyy toiselle sivulle. Jos lomake käsitellään JavaScriptillä, sivun uudelleenlataus hävittäisi kaikki muuttujien tiedot. `e.preventDefault()` estää oletustoiminnon, ja oma koodi hoitaa käsittelyn.

### c) What is debouncing an event?

Debounce tarkoittaa, että funktiota ei suoriteta jokaisen tapahtuman kohdalla, vaan vasta kun tapahtumat ovat lakanneet tietyksi ajaksi (esim. 300 ms). Esimerkiksi haku käynnistyy vasta, kun käyttäjä on lopettanut kirjoittamisen, eikä jokaisen kirjaimen kohdalla. Tämä säästää resursseja, kuten pyyntöjä palvelimelle.

## 6. Balloon

Vastaus tiedostoissa `kohta6.js` ja `kohta6.html`.

![Tulos](kuvat/kohta6.jpg)

