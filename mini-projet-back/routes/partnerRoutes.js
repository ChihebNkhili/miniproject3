const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const {
  listPartners,
  createPartner,
  updatePartner,
  deletePartner,
} = require("../controllers/partnerController");

const router = express.Router();

// Public route: list all partners
router.get("/", listPartners);

// Admin-only route: create a partner
router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("logoUrl").notEmpty().withMessage("Logo URL is required"),
    body("website").optional().isURL().withMessage("Website must be a valid URL"),
    body("contactEmail").optional().isEmail().withMessage("Contact email must be valid"),
    body("industry").optional().isString(),
    body("type").optional().isString(),
    body("featured").optional().isBoolean(),
    body("bannerUrl").optional().isString(),
  ],
  validateRequest,
  createPartner
);

// Admin-only route: update a partner
router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  [
    body("name").optional().notEmpty(),
    body("description").optional().notEmpty(),
    body("logoUrl").optional().notEmpty(),
    body("website").optional().isURL(),
    body("contactEmail").optional().isEmail(),
    body("industry").optional().isString(),
    body("type").optional().isString(),
    body("featured").optional().isBoolean(),
    body("bannerUrl").optional().isString(),
  ],
  validateRequest,
  updatePartner
);

// Admin-only route: delete a partner
router.delete("/:id", authenticate, authorizeRoles("admin"), deletePartner);

module.exports = router;
