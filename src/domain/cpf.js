function onlyDigits(value) {
  return String(value ?? "").replace(/\D/g, "");
}

function allSameDigits(cpf) {
  return /^(\d)\1{10}$/.test(cpf);
}

function calcCheckDigit(base) {
  let sum = 0;
  for (let i = 0; i < base.length; i++) {
    const digit = Number(base[i]);
    const weight = base.length + 1 - i;
    sum += digit * weight;
  }
  const mod = sum % 11;
  return mod < 2 ? 0 : 11 - mod;
}

function isValidCPF(input) {
  const cpf = onlyDigits(input);

  if (cpf.length !== 11) return false;
  if (allSameDigits(cpf)) return false;

  const firstNine = cpf.slice(0, 9);
  const d1 = calcCheckDigit(firstNine);

  const firstTen = cpf.slice(0, 10);
  const d2 = calcCheckDigit(firstTen);

  return cpf === `${firstNine}${d1}${d2}`;
}

module.exports = { isValidCPF };