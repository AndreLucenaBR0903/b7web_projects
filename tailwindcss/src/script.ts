let num1 = document.getElementById("num1") as HTMLInputElement;
let num2 = document.getElementById("num2") as HTMLInputElement;
let button = document.getElementById("calculate") as HTMLButtonElement;
let result = document.getElementById("result")!;

function calculate(n1: number, n2: number) {
    return n1 + n2;
}

button.addEventListener("click", () => {
    result.innerHTML = calculate(+num1.value, +num2.value).toString();
});
