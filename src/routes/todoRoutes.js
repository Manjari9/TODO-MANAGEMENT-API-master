const express = require('express');
const {
  createTodo,
  getTodos,
  getCompletedTodos,
  getTodoById,
  updateTodo,
  deleteTodo
} = require('../controllers/todoController');

const router = express.Router();

router.post('/', createTodo);
router.get('/', getTodos);
router.get('/completed', getCompletedTodos);
router.get('/:id', getTodoById);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

module.exports = router;
