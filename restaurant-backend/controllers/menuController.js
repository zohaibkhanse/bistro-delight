const Menu = require("../models/Menu");

const editableFields = ["name", "description", "price", "category", "imageUrl", "available"];

const pickMenuFields = (body) => {
  const result = {};
  for (const field of editableFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      result[field] = body[field];
    }
  }
  return result;
};

// Public: only available menu items are returned.
const getMenus = async (req, res, next) => {
  try {
    const menus = await Menu.find({ available: true }).sort({ category: 1, name: 1 });
    res.status(200).json({ success: true, count: menus.length, data: menus });
  } catch (error) {
    next(error);
  }
};

// Public: only available item details are visible.
const getMenuById = async (req, res, next) => {
  try {
    const menu = await Menu.findOne({ _id: req.params.id, available: true });
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu item not found" });
    }
    res.status(200).json({ success: true, data: menu });
  } catch (error) {
    next(error);
  }
};

// Protected: all items, including unavailable items, for admin dashboard.
const getAllMenusForAdmin = async (req, res, next) => {
  try {
    const menus = await Menu.find().sort({ updatedAt: -1 });
    res.status(200).json({ success: true, count: menus.length, data: menus });
  } catch (error) {
    next(error);
  }
};

const createMenu = async (req, res, next) => {
  try {
    const payload = pickMenuFields(req.body);
    const menu = await Menu.create(payload);
    res.status(201).json({ success: true, data: menu });
  } catch (error) {
    next(error);
  }
};

const updateMenu = async (req, res, next) => {
  try {
    const payload = pickMenuFields(req.body);
    const menu = await Menu.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu item not found" });
    }
    res.status(200).json({ success: true, data: menu });
  } catch (error) {
    next(error);
  }
};

const deleteMenu = async (req, res, next) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);
    if (!menu) {
      return res.status(404).json({ success: false, message: "Menu item not found" });
    }
    res.status(200).json({ success: true, message: "Menu item deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMenus,
  getMenuById,
  getAllMenusForAdmin,
  createMenu,
  updateMenu,
  deleteMenu
};
