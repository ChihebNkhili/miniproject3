const express = require("express");
const router = express.Router();
const poleController = require("../controllers/poleController");
const { authenticate, authorizeRoles } = require("../middleware/auth");

// All pole routes require authentication
router.use(authenticate);

// Pole CRUD
router.post("/", authorizeRoles("admin"), poleController.createPole);
router.get("/", authenticate, poleController.getAllPoles);
router.get("/my-pole", authenticate, authorizeRoles("moderator"), poleController.getMyPole);
router.get("/:id", poleController.getPoleById);

// Leader management

router.post("/leader/assign", authorizeRoles("admin"), poleController.assignLeader);
router.post("/leader/remove", authorizeRoles("admin"), poleController.removeLeader);
router.get("/leaders/available", authorizeRoles("admin"), poleController.getAvailableLeaders);
router.get("/leaderless", authorizeRoles("admin"), poleController.getLeaderlessPoles);

// Members management
router.post("/member/add", authorizeRoles("admin", "moderator"), poleController.addMember);
router.post("/member/remove", authorizeRoles("admin", "moderator"), poleController.removeMember);

//Delete pole
router.delete("/:id", authorizeRoles("admin"), poleController.deletePole);

// Get user's poles
router.get("/user/my-poles", authenticate, poleController.getUserPoles);


module.exports = router;
