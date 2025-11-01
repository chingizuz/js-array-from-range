const form = document.querySelector(".form");
const input1 = document.querySelector(".input1");
const input2 = document.querySelector(".input2");
const text = document.querySelector(".text");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const myArray = [];

  const val1 = input1.value;
  const val2 = input2.value;

  if (val1 === "" || val2 === "") {
    text.textContent = "Iltimos, ikkala inputni ham to‘ldiring.";
    return;
  }

  const num1 = parseInt(val1);
  const num2 = parseInt(val2);

  if (num1 >= num2) {
    text.textContent =
      "2-input qiymati 1-input qiymatidan katta bo‘lishi kerak.";
    return;
  }

  for (let i = num1 + 1; i < num2; i++) {
    if (i % 2 === 0) myArray.push(i);
  }

  text.textContent = `[${myArray.join(", ")}]`;
});