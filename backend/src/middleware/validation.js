// backend/src/middleware/validation.js
import { body, validationResult } from "express-validator";

// Common handler to send validation errors
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Don’t leak internal details – just send clean messages
    return res.status(400).json({
      message: "Invalid input.",
      errors: errors.array().map((e) => ({
        field: e.param,
        msg: e.msg,
      })),
    });
  }
  next();
}

// REGISTER: name, email, password, optional role
export const validateRegister = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be 2–100 characters."),
  body("email")
    .isEmail()
    .withMessage("Valid email is required.")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 8, max: 100 })
    .withMessage("Password must be at least 8 characters.")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter.")
    .matches(/[a-z]/)
    .withMessage("Password must contain at least one lowercase letter.")
    .matches(/[0-9]/)
    .withMessage("Password must contain at least one digit."),
  body("role")
    .optional()
    .isIn(["customer", "agent"])
    .withMessage("Role must be either customer or agent."),
  handleValidationErrors,
];

// LOGIN: email + password
export const validateLogin = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required.")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 1 })
    .withMessage("Password is required."),
  handleValidationErrors,
];

// REQUEST OTP: email only
export const validateRequestOtp = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required.")
    .normalizeEmail(),
  handleValidationErrors,
];

// VERIFY OTP: email + otp
export const validateVerifyOtp = [
  body("email")
    .isEmail()
    .withMessage("Valid email is required.")
    .normalizeEmail(),
  body("otp")
    .isLength({ min: 6, max: 6 })
    .withMessage("OTP must be exactly 6 digits.")
    .matches(/^[0-9]+$/)
    .withMessage("OTP must contain only digits."),
  handleValidationErrors,
];

// CHAT MESSAGE: message text + optional category
export const validateChatMessage = [
  body("message")
    .isString()
    .withMessage("Message is required.")
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage("Message must be between 1 and 1000 characters."),
  body("category")
    .optional()
    .isIn(["products", "orders", "policy", "other"])
    .withMessage("Invalid category."),
  handleValidationErrors,
];
