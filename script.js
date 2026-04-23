const input = document.querySelector(".input");
const buttons = document.querySelector(".buttons");
const equal = document.querySelector(".equal");


function deleteInput() {
  return input.innerText = input.innerText.slice(0, input.innerText.length - 1);
}

function clearInput() {
  return input.innerText = "0";
}

equal.addEventListener("click", () => {
  input.innerText = eval(input.innerText);
});

buttons.addEventListener("click", (e) => {
  const btns = e.target.classList.contains("buttons");
  const row = e.target.classList.contains("row");
  if (btns || row) return;
  else if (e.target.innerText === "DE") deleteInput();
  else if (e.target.innerText === "AC") clearInput();
  else if (e.target.innerText !== "=") {
    if (input.innerText[0] === "0") input.innerText = e.target.innerText;
    else input.innerText += e.target.innerText;
  } else return;
});

