function calculate() {
  // Get user input
  let conf1 = document.getElementById("expression").value.trim();
  let result;

  // Addition
  if (conf1.includes("+")) {
    let conf2 = conf1.split("+");
    result = Number(conf2[0]) + Number(conf2[1]);

  // Subtraction
  } else if (conf1.includes("-")) {
    let conf2 = conf1.split("-");
    result = Number(conf2[0]) - Number(conf2[1]);

  // Multiplication
  } else if (conf1.includes("*")) {
    let conf2 = conf1.split("*");
    result = Number(conf2[0]) * Number(conf2[1]);

  // Division
  } else if (conf1.includes("/")) {
    let conf2 = conf1.split("/");
    result = Number(conf2[0]) / Number(conf2[1]);

  // Invalid input
  } else {
    result = "Invalid expression";
  }

  // Display the result
  document.getElementById("kuchbhi").innerText = result;
}
