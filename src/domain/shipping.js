function calculateShipping({ distanceKm, weightKg, express = false }) {
  const d = Number(distanceKm);
  const w = Number(weightKg);

  if (!Number.isFinite(d) || d < 0) throw new Error("distanceKm inválida");
  if (!Number.isFinite(w) || w <= 0) throw new Error("weightKg inválido");

  const base = 12.0;
  const perKm = 0.9;
  const perKg = 2.2;

  let total = base + d * perKm + w * perKg;

  if (total < 18) total = 18;
  if (total > 250) total = 250;

  if (express) total *= 1.25;

  return Math.round(total * 100) / 100;
}

module.exports = { calculateShipping };