## 1. JS-GENERAL-T-BASICS-1

### a) `"intomieli"`

`"intomieli"` on merkkijono (string). Sen tunnistaa lainausmerkeistä.

### b) `==`

`==` tarkoittaa arvojen vertailua sen jälkeen, kun niiden tyypit on muunnettu.

### c) `===`

`===` tarkoittaa, että arvoja verrataan myös niiden tyyppien perusteella.

### d) `"Se" + " " + "on" + " " + "totta" + "."`

`"Se" + " " + "on" + " " + "totta" + "."` tarkoittaa merkkijonojen yhdistämistä. Tuloksena on merkkijono `"Se on totta."`

### e) `var port = 3001; var currentPort = port || 3000;`

Muuttujan `currentPort` arvo on `3001`. Operaattori `||` palauttaa vasemmanpuoleisen arvon, jos se on tosi.

### f)

```js
var saldo = 0;
if (saldo) {
  console.log("Rahaa on");
} else {
  console.log("Rahaa ei ole");
}
```

Konsoli tulostaa `"Rahaa ei ole"`. Muuttujan `saldo` arvo on `0`, ja `0` on JavaScriptissä epätosi (falsy). Siksi `if`-ehto ei toteudu ja suoritetaan `else`-haara.

## 2. JS-GENERAL-T-BASICS-2

Koodi ei toimi kokonaan. Ensimmäinen `console.log` tulostaa `25`, mutta rivillä 4 tulee virhe `TypeError`, koska vakion (`const`) arvoa ei voi muuttaa. Virheen jälkeen ohjelma pysähtyy, joten viimeistä `console.log`-riviä ei suoriteta.

Korjaus: muutetaan `const cNumber = 5;` muotoon `let cNumber = 5;`. Silloin muuttujan arvoa voi muuttaa.

```js
let number = 5;
let cNumber = 5;
console.log(number * cNumber);
cNumber = 6;
console.log(number * cNumber);
```

## 3. JS-GENERAL-P-BASICS-1

### a)

Vastaus tiedostossa `kohta3a.js`.

![Tulos alku](kuvat/kohta3a-alku.jpg)

![Tulos loppu](kuvat/kohta3a-loppu.jpg)

### b)

Vastaus tiedostossa `kohta3b.js`.

![Tulos](kuvat/kohta3b.png)


## 4. JS-GENERAL-P-BASICS-2

Vastaus tiedostossa `kohta4_FizzBuzz.js`.

![Tulos osa1](kuvat/kohta4_osa1.png)

![Tulos osa2](kuvat/kohta4_osa2.png)

![Tulos osa3](kuvat/kohta4_osa3.png)


## 5. JS-ARRAY-T-BASICS-2

### a) Can the same array contain numbers and objects at the same time?

Kyllä. Sama taulukko voi sisältää lukuja ja olioita samaan aikaan.

### b) Give one example of an array method that modifies the array in place, and one example of a method that returns a modified copy of the array.

Metodi `push(x)` muuttaa alkuperäistä taulukkoa. Se lisää x:n loppuun.

Metodi `slice(a, b)` ei muutta alkuperäistä taulukkoa. Se kopioi osan kohdasta `a` kohtaan `b` (`b` ei mukana) ja palauttaa uuden taulukon.

### c) When checking the length of an array, are you using a property or a method of the array?

Kun tarkistan taulukon pituuden, käytän taulukon ominaisuutta `length`.


## 6. JS-ARRAY-P-ARRAY-PROPERTIES-1

Vastaus tiedostossa `kohta6.js`.

![Tulos](kuvat/kohta6.png)