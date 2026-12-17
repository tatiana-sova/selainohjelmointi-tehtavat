const convertToMinutesFormat = hoursInHundredths => {
    const h = Math.floor(Number(hoursInHundredths.replace(",",".")));
    const min = Math.round((Number(hoursInHundredths.replace(",","."))  - h) * 60);
    return `${String(h)}:${String(min).padStart(2, "0")}`;
};

function showResult () {
    const x = document.querySelector("#decimalHours").value;
    const text = `${x} hours is ${convertToMinutesFormat(x)} in hours and minutes`;
    document.querySelector("#result").textContent = text;
}

document.querySelector("#convert").addEventListener("click", () => {
    showResult();
});

