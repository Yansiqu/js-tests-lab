const { calculateShipping } = require("../src/domain/shipping");

test("calcula frete básico", () => {
  const value = calculateShipping({ distanceKm: 10, weightKg: 2 });
  expect(value).toBeGreaterThan(0);
});