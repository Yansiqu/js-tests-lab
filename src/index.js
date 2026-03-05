const { isValidCPF } = require("./domain/cpf");
const { isValidEmail } = require("./domain/email");
const { calculateShipping } = require("./domain/shipping");
const { calculateDiscountedTotal } = require("./domain/discount");

module.exports = {
  isValidCPF,
  isValidEmail,
  calculateShipping,
  calculateDiscountedTotal
};