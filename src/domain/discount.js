function round2(value) {
  return Math.round(value * 100) / 100;
}

function couponPercent(code) {
  const map = {
    WELCOME10: 10,
    SAVE15: 15,
    BLACK20: 20
  };
  return map[String(code || "").toUpperCase()] || 0;
}

function calculateDiscountedTotal({ subtotal, couponCode = "", itemsCount = 1 }) {
  const s = Number(subtotal);
  const count = Number(itemsCount);

  if (!Number.isFinite(s) || s < 0) throw new Error("subtotal inválido");
  if (!Number.isFinite(count) || count < 1) throw new Error("itemsCount inválido");

  let percent = couponPercent(couponCode);

  if (count >= 10) percent += 8;
  else if (count >= 5) percent += 5;

  if (percent > 35) percent = 35;

  const total = s * (1 - percent / 100);
  return round2(total);
}

module.exports = { calculateDiscountedTotal };