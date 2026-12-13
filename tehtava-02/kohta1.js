function isLeapYear(year) {
    return (year % 4 === 0) && (year % 100 !== 0 || year % 400 === 0);
}

function showResult(year) {
    var text = isLeapYear(year)
                ? "Year " + year + " is a leap year"
                : "Year " + year + " is not a leap year"  
    document.querySelector("#result").textContent = text;
}

document.querySelector("#check").addEventListener("click", function () {
    showResult(Number(document.querySelector("#year").value)); 
})