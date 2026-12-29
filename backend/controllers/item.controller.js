const mongoose = require('mongoose');
const Item = require('../models/Item');

const listItems = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.reportType) filter.reportType = req.query.reportType;
    if (req.query.category) filter.category = req.query.category;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.search) filter.itemName = { $regex: req.query.search, $options: 'i' };
    res.json(await Item.find(filter).sort({ createdAt: -1 }));
  } catch (err) { next(err); }
};
const getItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) { next(err); }
};
const createItem = async (req, res, next) => {
  try { const item = await Item.create(req.body); res.status(201).json(item); }
  catch (err) { if (err.name === 'ValidationError') return res.status(400).json({ message: err.message }); next(err); }
};
const updateItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) { if (err.name === 'ValidationError') return res.status(400).json({ message: err.message }); next(err); }
};
const deleteItem = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Report deleted' });
  } catch (err) { next(err); }
};
module.exports = { listItems, getItem, createItem, updateItem, deleteItem };
