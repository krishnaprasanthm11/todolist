import React, { useState } from "react";
import todo from "../assets/todo.jpg";

const TodoApp = () => {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);


  const addTodo = () => {
    if (todo.trim() === "") {
      alert("No value ✖✖✖");
      return;
    }
    setTodoList([...todoList, { id: Date.now(), text: todo, complete: false }]);
    setTodo(""); // clear input after adding
  };

  const toggleComplete = (id) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, complete: !item.complete } : item
      )
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };
  

  return (
    <div
      className="container vh-100 d-flex justify-content-center align-items-center "
      
    >
      <div className="col-12 col-md-6 text-center p-4 border rounded-4 shadow">
        <h1 className="mb-4 text-primary">Todo List</h1>

        {/* Input Section */}
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter the detail"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          
          <button onClick={addTodo} className="btn btn-primary">
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="list-group">
          {todoList.length === 0 && (
            <li className="list-group-item text-muted">No tasks added yet</li>
          )}
          {todoList.map((item) => (
            <li
              key={item.id}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                item.complete
                  ? "text-decoration-line-through text-secondary"
                  : ""
              }`}
              onClick={() => toggleComplete(item.id)}
              style={{ cursor: "pointer" }}
            >
              {item.text}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTodo(item.id);
                }}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoApp;
