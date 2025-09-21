import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
  // ✅ Put states here
  const [todos, setTodos] = useState([]);
  const [headingInput, setHeadingInput] = useState('');
  const [listInputs, setListInputs] = useState({});

  // ✅ Functions go here
  const handleAddTodo = () => {
    if (headingInput.trim() !== '') {
      setTodos([...todos, { heading: headingInput, lists: [] }]);
      setHeadingInput('');
    }
  };

  const handleListInputChange = (index, value) => {
    setListInputs({ ...listInputs, [index]: value });
  };

  const handleAddList = (index) => {
    if (listInputs[index] && listInputs[index].trim() !== '') {
      const newTodos = [...todos];
      newTodos[index].lists.push(listInputs[index]);
      setTodos(newTodos);
      setListInputs({ ...listInputs, [index]: '' });
    }
  };

  const handleDeleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  // ✅ JSX at the bottom
  return (
    <>
      <div className="todo-container">
        <h1 className="title">My Todo List</h1>
        <div className="input-container">
          <input
            type="text"
            className="heading-input"
            placeholder="Enter heading"
            value={headingInput}
            onChange={(e) => setHeadingInput(e.target.value)}
          />
          <button className="add-list-button" onClick={handleAddTodo}>
            Add Heading
          </button>
        </div>
      </div>

      <div className="todo_main">
        {todos.map((todo, index) => (
          <div key={index} className="todo-card">
            <h3>{todo.heading}</h3>
            <button
              className="delete-button-heading"
              onClick={() => handleDeleteTodo(index)}
            >
              Delete Heading
            </button>

            <div className="heading_todo">
              <input
                type="text"
                className="list-input"
                value={listInputs[index] || ''}
                onChange={(e) =>
                  handleListInputChange(index, e.target.value)
                }
                placeholder="Enter list item"
              />
              <button
                className="add-list-button"
                onClick={() => handleAddList(index)}
              >
                Add List
              </button>
            </div>

            <ul>
              {todo.lists.map((item, listIndex) => (
                <li key={listIndex} className="todo_inside_list">
                  <p>{item}</p>
                  
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default TodoList;
