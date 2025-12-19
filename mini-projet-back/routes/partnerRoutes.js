const express = require("express");
const { body } = require("express-validator");
const { authenticate, authorizeRoles } = require("../middleware/auth");
const validateRequest = require("../middleware/validateRequest");
const { listPartners, createPartner, updatePartner, deletePartner } = require("../controllers/partnerController");

const router = express.Router();

router.get("/", listPartners);

router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  [body("name").notEmpty(), body("description").notEmpty(), body("logoUrl").notEmpty()],
  validateRequest,
  createPartner
);

router.put("/:id", authenticate, authorizeRoles("admin"), updatePartner);
router.delete("/:id", authenticate, authorizeRoles("admin"), deletePartner);

module.exports = router;

