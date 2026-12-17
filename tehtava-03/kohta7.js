function buildRegisterNumber(theLetters, theDigits) {
    const REGNUMLET = /^[A-VX-Z]{2,3}$/;
    const REGNUMDIG = /^[1-9]\d{0,2}$/;
    try {
        if (!REGNUMLET.test(theLetters)) {
            throw new Error("Invalid register number letters");
        }
        if (!REGNUMDIG.test(theDigits)) {
            throw new Error("Invalid register number digits");
        }
        return theLetters + "-" + theDigits;
    } catch (err) {
        console.log(err.name + ": " + err.message);
    }
}

console.log(buildRegisterNumber("AX", "12"));

console.log(buildRegisterNumber("UUI", "6"));

console.log(buildRegisterNumber("GFS", "200"));

console.log(buildRegisterNumber("X", "100"));

console.log(buildRegisterNumber("YUT", "020"));

console.log(buildRegisterNumber("WWW", "100"));

console.log(buildRegisterNumber("aX", "12"));

console.log(buildRegisterNumber("TY", ""));

console.log(buildRegisterNumber("TYP", "5647"));

console.log(buildRegisterNumber("TYDE", "490"));