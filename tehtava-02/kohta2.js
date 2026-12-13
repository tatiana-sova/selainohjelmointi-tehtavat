var arrayNumbers = [6, 4, 2, 5, 9, 7, 5, 7, 2];

var containsNumber = function (numbers, aNumber) {
    var i = numbers.indexOf(aNumber);
    return i === -1 ? false : true;
};

function showResult (number) {
    var text = containsNumber(arrayNumbers, number)
                ? "Array contains the number " + number
                : "Array doesn't contain the number " + number;
    document.querySelector("#result").textContent = text;
}

document.querySelector("#check").addEventListener("click", function () {
    showResult(Number(document.querySelector("#number").value));
});