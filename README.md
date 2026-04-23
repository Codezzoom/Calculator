# 🧮 Calculator App

A simple and modern **Calculator App** built using **HTML, CSS, and JavaScript**.
It supports basic arithmetic operations with a clean UI and responsive button layout.

---

## 📸 Preview

![Calculator Preview](assets/images/preview.png)

---

## 🚀 Features

- Basic arithmetic operations (+, −, ×, ÷)
- Delete last character (DE)
- Clear all input (AC)
- Real-time input display
- Responsive button layout
- Clean and minimal UI design

---

## 📁 Project Structure

```text
calculator-app/
│── index.html
│── style.css
│── script.js
```

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript**
- **Google Fonts (Poppins)**

---

## ⚙️ How It Works

### 1. Selecting Elements

JavaScript selects the main UI elements:

```js
const input = document.querySelector(".input");
const buttons = document.querySelector(".buttons");
const equal = document.querySelector(".equal");
```

- `.input` → display screen
- `.buttons` → container for all buttons
- `.equal` → equals button

---

### 2. Adding Input Values

The app listens for button clicks and updates the display:

```js
buttons.addEventListener("click", (e) => {
  const btns = e.target.classList.contains("buttons");
  const row = e.target.classList.contains("row");

  if (btns || row) return;
  else if (e.target.innerText !== "=") {
    if (input.innerText[0] === "0") input.innerText = e.target.innerText;
    else input.innerText += e.target.innerText;
  }
});
```

- Prevents clicking container elements
- Appends numbers/operators to the display
- Replaces initial `0`

---

### 3. Evaluate Expression

```js
equal.addEventListener("click", () => {
  input.innerText = eval(input.innerText);
});
```

- Uses `eval()` to calculate the expression
- Displays the result instantly

---

### 4. Delete Last Character (DE)

```js
function deleteInput() {
  return (input.innerText = input.innerText.slice(
    0,
    input.innerText.length - 1,
  ));
}
```

- Removes the last entered character

---

### 5. Clear All (AC)

```js
function clearInput() {
  return (input.innerText = "0");
}
```

- Resets display to default

---

### 6. Special Button Handling

```js
else if (e.target.innerText === "DE") deleteInput();
else if (e.target.innerText === "AC") clearInput();
```

Handles:

- **DE → delete last input**
- **AC → reset input**

---

## 🎨 UI Highlights

### Calculator Container

```css
.calculator {
  background-color: #3b4554;
  border-radius: 0.8rem;
}
```

### Display Screen

```css
.input {
  font-size: 4rem;
  color: #e2f6ff;
}
```

### Buttons

```css
button {
  background-color: #3b4554;
  color: #e2f6ff;
  border-radius: 0.6rem;
}
```

### Highlighted Operators

```css
.green {
  color: #73e3d4;
}
```

---

## ▶️ How to Run

1. Download or clone the project
2. Open `index.html` in your browser
3. Start calculating 🎉

---

## ⚠️ Important Note

Your calculator uses:

```js
eval(input.innerText);
```

While simple, `eval()` can be unsafe if used with user-generated input in real applications.

👉 For production apps, consider using:

- a math parser library
- or custom logic for safer evaluation

---

## 🔮 Future Improvements

- Keyboard support
- Scientific calculator features
- Input validation (prevent invalid expressions)
- History of calculations
- Dark/Light mode toggle
- Replace `eval()` with safer logic

---

## ➕ Example Usage

```
Input:  5 + 3 * 2
Output: 11
```

---

## 📄 License

Free to use for learning and personal projects.

---

## 🙌 Author

Github: https://www.github.com

---
