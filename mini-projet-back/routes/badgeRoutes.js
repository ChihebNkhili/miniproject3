const express = require("express");
const { listBadges } = require("../controllers/badgeController");

const router = express.Router();

router.get("/", listBadges);

module.exports = router;

