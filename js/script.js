"use strict";
const btnContainer = document.getElementById("btn-container");
const textarea = document.getElementById("textarea");
const delBtn = document.getElementsByClassName("btn--del");
let textareaValue = textarea.value;

btnContainer.addEventListener("click", function (e) {
  e.preventDefault();
  if (e.target.classList.contains("btn__container")) return;
  const target = e.target.dataset.value;

  // RESET Button
  if (target === "reset") {
    textarea.value = "";
    textareaValue = textarea.value;
    return;
  }

  const invalidInputs = ["Infinity", "-Infinity", "NaN"];
  // Del button
  if (target === "del") {
    if (invalidInputs.includes(textareaValue)) {
      textarea.value = "";
      textareaValue = textarea.value;
      return;
    }
    textareaValue = textareaValue.slice(0, -1);
    textarea.value = textareaValue;
    return;
  }

  // Valid inputs
  const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const operations = [
    "minus",
    "multiply",
    "plus",
    "divide",
    "point",
    "equal",
    "del",
  ];
  const operationsWithSymbol = ["+", "-", "*", "/"];

  // Functions
  function updateUI(operation) {
    textareaValue += operation;
    textarea.value = textareaValue;
  }

  function pointOp() {
    if (textareaValue.includes(".")) return;
    if (textareaValue === "") {
      textareaValue += "0.";
      textarea.value = textareaValue;
      return;
    }
    updateUI(".");
  }

  function plusOp() {
    if (textareaValue.endsWith("-")) {
      textareaValue = textareaValue.replace("-", "+");
      textarea.value = textareaValue;
    } else {
      updateUI("+");
      return;
    }
  }
  function minusOp() {
    if (textareaValue.endsWith("+")) {
      textareaValue = textareaValue.replace("+", "-");
      textarea.value = textareaValue;
    } else {
      updateUI("-");
      return;
    }
  }
  function timesOp() {
    // if (textareaValue.includes("*")) {
    //   return;
    // } else
    if (textareaValue.endsWith("/")) {
      textareaValue = textareaValue.replace("/", "*");
      textarea.value = textareaValue;
    } else {
      updateUI("*");
      return;
    }
  }
  function divideOp() {
    if (textareaValue.includes("/")) {
      return;
    } else if (textareaValue.endsWith("*")) {
      textareaValue = textareaValue.replace("*", "/");
      textarea.value = textareaValue;
    } else {
      updateUI("/");
      return;
    }
  }

  function equalOp() {
    let buffer = "";
    const tokens = [];
    let result = 0;

    // Token distributer
    [...textareaValue].forEach((val, i, arr) => {
      if (isNaN(val)) {
        if (buffer) tokens.push(buffer);
        buffer = "";
        tokens.push(val);
      } else {
        buffer += val;
      }

      if (i === arr.length - 1 && buffer) tokens.push(buffer);
    });

    while (tokens.includes("*") || tokens.includes("/")) {
      // READ The loop didn't work because i was using beforeDivideIndex to get the number index before the divide sign but i could have done it divideIndex - 1. oooo LOL man

      ///////////////////////////////////
      // Checks for Divide and operate
      const divideIndexBoolean = tokens.includes("/");
      const divideIndex = tokens.indexOf("/");

      if (divideIndexBoolean) {
        const beforeDivide = Number(tokens[divideIndex - 1]);
        // const beforeDivideIndex = tokens.indexOf(String(beforeDivide));
        const afterDivide = Number(tokens[divideIndex + 1]);
        // const afterDivideIndex = tokens.indexOf(String(afterDivide));
        const multiplied = beforeDivide / afterDivide;

        // creates infinite loop tokens.splice(beforeDivideIndex, 3, multiplied);
        tokens.splice(divideIndex - 1, 3, multiplied);
        if (tokens.length < 2) {
          result += Number(tokens.slice(-1));
        }
      }

      // Checks for multiplication and operate
      const xIndexBoolean = tokens.includes("*");
      const xIndex = tokens.indexOf("*");
      if (xIndexBoolean) {
        const beforeX = Number(tokens[xIndex - 1]);
        // const xBeforeIndex = tokens.indexOf(String(beforeX));
        const afterX = Number(tokens[xIndex + 1]);
        // const xAfterIndex = tokens.indexOf(String(afterX));
        const multiplied = beforeX * afterX;

        tokens.splice(xIndex - 1, 3, multiplied);
        if (tokens.length < 2) {
          result += Number(tokens.slice(-1));
        }
      }
    }
    const minusPlusBoolean = tokens.includes("+") || tokens.includes("-");
    if (minusPlusBoolean) {
      const final = tokens.reduce((acc, val, i, arr) => {
        if (val === "+") return +acc + +arr[i + 1];
        if (val === "-") return +acc - arr[i + 1];
        if (!isNaN(+val)) return +acc;
      });
      result += final;
    }

    // textareaValue = textarea.value = String(tokens.slice(-1));
    textareaValue = textarea.value = String(result);
  }

  // Conditions
  if (numbers.includes(target)) {
    // Double zero prohibit
    if (textareaValue === "0") {
      if (target === "0") {
        textareaValue = "0";
      }
    }

    if (textareaValue === "0" && target !== "0") {
      textareaValue = e.target.dataset.value;
      textarea.value = textareaValue;
    } else {
      textareaValue += e.target.dataset.value;
      textarea.value = textareaValue;
    }
  }

  if (operations.includes(target)) {
    if (target === "plus") plusOp();
    if (target === "minus") minusOp();
    if (target === "multiply") timesOp();
    if (target === "divide") divideOp();
    if (target === "equal") equalOp();
    if (target === "point") pointOp();
  }
});
