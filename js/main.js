function convertData() {
  var dollar = document.getElementById("dollar").value;
  var result = document.getElementById("result");

  if (dollar == "") {
    result.innerHTML = "Enter a Value";
  } else if (isNaN(dollar)) {
    result.innerHTML = "Enter Number not Text";
  } else if (dollar < 0) {
    result.innerHTML = "Enter Positive Number";
  } else if (dollar == 0) {
    result.innerHTML = "Enter Number Greater than 0";
  } else {
    result.innerHTML = dollar * 50 + " LE";
  }
  return false;
}
