const router = require('express').Router();
const c = require('../controllers/item.controller');
router.route('/').get(c.listItems).post(c.createItem);
router.route('/:id').get(c.getItem).put(c.updateItem).delete(c.deleteItem);
module.exports = router;
