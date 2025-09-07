var num1 = document.getElementById("num1");
var num2 = document.getElementById("num2");
var button = document.getElementById("calculate");
var result = document.getElementById("result");
function calculate(n1, n2) {
    return n1 + n2;
}
button.addEventListener("click", function () {
    result.innerHTML = calculate(+num1.value, +num2.value).toString();
});
