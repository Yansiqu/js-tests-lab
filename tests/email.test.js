const { isValidEmail } = require("../src/domain/email");

test("email válido", () => {
  expect(isValidEmail("teste@email.com")).toBe(true);
});

test("email inválido", () => {
  expect(isValidEmail("testeemail.com")).toBe(false);
});