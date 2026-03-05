const { isValidCPF } = require("../src/domain/cpf");

test("CPF válido", () => {
  expect(isValidCPF("52998224725")).toBe(true);
});

test("CPF inválido", () => {
  expect(isValidCPF("11111111111")).toBe(false);
});