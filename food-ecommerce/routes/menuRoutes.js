const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");

// CREATE menu item
router.post("/", async (req, res) => {
  try {
    const menuItem = new Menu(req.body);
    const savedItem = await menuItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET menu by restaurant ID
router.get("/restaurant/:restaurantId", async (req, res) => {
  try {
    const items = await Menu.find({
      restaurant: req.params.restaurantId
    }).populate("restaurant");

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
