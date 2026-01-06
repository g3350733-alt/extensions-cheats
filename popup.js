function solve() {
  const input = document.getElementById("input").value;
  const resultDiv = document.getElementById("result");

  try {
    const result = eval(input);
    resultDiv.textContent = "Result: " + result;
  } catch {
    resultDiv.textContent = "Invalid math expression";
  }
}
