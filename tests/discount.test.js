const { calculateDiscountedTotal } = require("../src/domain/discount");

test("aplica desconto", () => {
  const total = calculateDiscountedTotal({ subtotal: 100, couponCode: "WELCOME10", itemsCount: 1 });
  expect(total).toBe(90);
});