function checkout() {
  let name = document.getElementById("name").value;
  let category = document.getElementById("category").value;
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);
  let coupon = document.getElementById("coupon").value.toUpperCase();
  let payment = document.getElementById("payment").value;

  let subtotal = price * quantity;

  let categoryDiscount = 0;
  let couponDiscount = 0;
  let paymentDiscount = 0;

  // Category Discount

  if (category == "electronics") {
    categoryDiscount = subtotal * 0.1;
  } else if (category == "clothes") {
    categoryDiscount = subtotal * 0.15;
  } else if (category == "food") {
    categoryDiscount = subtotal * 0.05;
  }

  let total = subtotal - categoryDiscount;

  // Coupon

  if (coupon == "SAVE10") {
    couponDiscount = total * 0.1;
  }

  total -= couponDiscount;

  // Payment Discount

  if (payment == "visa") {
    paymentDiscount = total * 0.05;
  } else if (payment == "wallet") {
    paymentDiscount = total * 0.08;
  }

  total -= paymentDiscount;

  // Bonus

  if (total < 0) {
    total = 0;
  }

  // VAT 14%

  let vat = total * 0.14;

  let finalPrice = total + vat;

  document.getElementById("invoice").innerHTML =
    "<h2>Invoice</h2>" +
    "<p><b>Customer:</b> " +
    name +
    "</p>" +
    "<p><b>Category:</b> " +
    category +
    "</p>" +
    "<p><b>Subtotal:</b> $" +
    subtotal.toFixed(2) +
    "</p>" +
    "<p><b>Category Discount:</b> -$" +
    categoryDiscount.toFixed(2) +
    "</p>" +
    "<p><b>Coupon Discount:</b> -$" +
    couponDiscount.toFixed(2) +
    "</p>" +
    "<p><b>Payment Discount:</b> -$" +
    paymentDiscount.toFixed(2) +
    "</p>" +
    "<p><b>VAT (14%):</b> $" +
    vat.toFixed(2) +
    "</p>" +
    "<hr>" +
    "<h2>Total = $" +
    finalPrice.toFixed(2) +
    "</h2>";
}
