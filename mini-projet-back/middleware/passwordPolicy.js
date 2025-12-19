const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|:;'",.<>/?]).{10,}$/;

const enforcePasswordPolicy = (password) => PASSWORD_REGEX.test(password);

module.exports = { enforcePasswordPolicy, PASSWORD_REGEX };

