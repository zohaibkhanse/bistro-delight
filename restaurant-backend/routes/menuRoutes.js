const express = require("express");
const requireAdmin = require("../middleware/authMiddleware");
const {
  getMenus,
  getMenuById,
  getAllMenusForAdmin,
  createMenu,
  updateMenu,
  deleteMenu
} = require("../controllers/menuController");

const router = express.Router();

router.get("/", getMenus);
router.get("/admin/all", requireAdmin, getAllMenusForAdmin);
router.get("/:id", getMenuById);
router.post("/", requireAdmin, createMenu);
router.put("/:id", requireAdmin, updateMenu);
router.delete("/:id", requireAdmin, deleteMenu);

module.exports = router;
