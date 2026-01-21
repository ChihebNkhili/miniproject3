const express = require("express");
const router = express.Router();
const userController = require("../controllers/usercontroller");
const { authenticate, authorizeRoles } = require("../middleware/auth");

router.use(authenticate);

router.get("/me", userController.getProfile);
router.put("/me", userController.updateProfile);
router.put("/me/password", userController.changePassword);
router.get("/me/activity", userController.getMyActivity);
router.get("/me/topics", userController.getMyTopics);
router.get("/pole-members", authenticate, authorizeRoles("admin", "human resources", "treasurer", "moderator"), userController.getPoleMembers);

router.get("/stats", authenticate, authorizeRoles("admin", "moderator", "treasurer", "human resources", "general secretary"), userController.getSystemStats);


router.get("/profile/:username", userController.getProfileByUsername);
router.get("/:id/topics", userController.getUserTopics);
router.get("/:username", userController.getProfileByUsername);

router.get("/", authorizeRoles("admin", "human resources", "treasurer", "moderator"), userController.listUsers);

router.put("/:id/role", authorizeRoles("admin"), userController.assignRole);

router.post("/:id/approve", authorizeRoles("admin", "human resources"), userController.approveUser);

router.post("/:id/grant-paid", authorizeRoles("treasurer"), userController.grantPaid);
router.post("/:id/remove-paid", authorizeRoles("treasurer"), userController.removePaid);

router.delete("/:id", authorizeRoles("admin"), userController.deleteUser);


module.exports = router;
