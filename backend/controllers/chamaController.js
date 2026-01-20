const Chama = require('../models/Chama');

const createChama = async (req, res) => {
  const { name, description } = req.body;
  const chama = await Chama.create({ name, description, admin: req.user._id, members: [req.user._id] });
  res.status(201).json(chama);
};

const getChamas = async (req, res) => {
  const chamas = await Chama.find({ members: req.user._id });
  res.json(chamas);
};

module.exports = { createChama, getChamas };
