function isValidEmail(email) {
  const value = String(email ?? "").trim();
  if (!value) return false;
  if (value.includes(" ")) return false;

  const at = value.indexOf("@");
  if (at <= 0) return false;
  if (value.lastIndexOf("@") !== at) return false;

  const domain = value.slice(at + 1);
  if (!domain.includes(".")) return false;

  return true;
}

module.exports = { isValidEmail };