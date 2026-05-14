// validate.js

// Email validation
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Password validation (min 8 chars, at least 1 letter & 1 number)
export const validatePassword = (password) => {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
  return regex.test(password);
};

// Name validation (only letters + spaces)
export const validateName = (name) => {
  const regex = /^[A-Za-z\s]{2,}$/;
  return regex.test(name.trim());
};

// Required field check
export const isEmpty = (value) => {
  return !value || value.trim().length === 0;
};