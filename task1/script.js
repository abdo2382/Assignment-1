let userPin = "1234";
let balance = 5000;
let attempts = 0;

function performOperation() {
  let enteredPin = document.getElementById("pin").value;
  let operation = document.getElementById("operation").value;
  let amount = Number(document.getElementById("amount").value);
  let result = document.getElementById("result");

  if (attempts >= 3) {
    result.innerHTML = "❌ Account Locked";
    return;
  }

  if (enteredPin !== userPin) {
    attempts++;
    result.innerHTML = "❌ Wrong PIN. Attempts Left: " + (3 - attempts);
    return;
  }

  attempts = 0;

  if (operation === "withdraw") {
    if (amount <= 0) {
      result.innerHTML = "Enter valid amount";
    } else if (amount > balance) {
      result.innerHTML = "Insufficient Balance";
    } else {
      balance -= amount;
      result.innerHTML = "Withdrawal Successful<br>Balance = $" + balance;
    }
  } else if (operation === "deposit") {
    if (amount <= 0) {
      result.innerHTML = "Deposit must be greater than zero";
    } else {
      balance += amount;
      result.innerHTML = "Deposit Successful<br>Balance = $" + balance;
    }
  } else if (operation === "balance") {
    result.innerHTML = "Current Balance = $" + balance;
  } else if (operation === "changePin") {
    let newPin = document.getElementById("amount").value;

    if (newPin.length !== 4) {
      result.innerHTML = "PIN must be exactly 4 digits";
    } else {
      userPin = newPin;
      result.innerHTML = "PIN Changed Successfully";
    }
  }
}
