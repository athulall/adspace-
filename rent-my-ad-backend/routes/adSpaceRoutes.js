const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  addAdSpace,
  getAllSpaces,
  getMySpaces,
  updateSpace,
  deleteSpace
} = require("../controllers/adSpaceController");

const router = express.Router();

router.get("/", getAllSpaces);
router.get("/my", protect, getMySpaces);
router.post("/", protect, addAdSpace);
router.put("/:id", protect, updateSpace);
router.delete("/:id", protect, deleteSpace);

module.exports = router;
