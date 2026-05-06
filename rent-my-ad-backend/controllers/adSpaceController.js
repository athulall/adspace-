const AdSpace = require("../models/AdSpace");

exports.addAdSpace = async (req, res) => {
  const space = await AdSpace.create({
    ...req.body,
    ownerId: req.user.id
  });
  res.status(201).json(space);
};

exports.getAllSpaces = async (req, res) => {
  const spaces = await AdSpace.find({ status: "active" });
  res.json(spaces);
};

exports.getMySpaces = async (req, res) => {
  const spaces = await AdSpace.find({ ownerId: req.user.id });
  res.json(spaces);
};

exports.updateSpace = async (req, res) => {
  const space = await AdSpace.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(space);
};

exports.deleteSpace = async (req, res) => {
  await AdSpace.findByIdAndDelete(req.params.id);
  res.json({ message: "Space removed" });
};
