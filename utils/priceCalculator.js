const prices = {
  Shirt: 50,
  Pants: 70,
  Saree: 100
};

function calculateBill(garments) {
  let total = 0;

  garments.forEach((item) => {
    total += prices[item.type] * item.quantity;
  });

  return total;
}

module.exports = { calculateBill };