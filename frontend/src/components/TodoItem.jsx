import { useState } from "react";
import PropTypes from "prop-types";
import {
  FaToggleOn,
  FaToggleOff,
  FaTrash,
  FaCheck,
  FaTimes,
  FaEdit,
} from "react-icons/fa";
import { useDispatch } from "react-redux";
import { removeTodo, updateTodo } from "../features/TodoSlice.js";
import { confirmAlert } from "react-confirm-alert";
import "react-confirm-alert/src/react-confirm-alert.css";

const TodoItem = ({ todo, index = 0 }) => { // Default value for index
  const completed = todo.completed; // Assumes completed is already 0 or 1 (numeric)
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");
  const [editPriority, setEditPriority] = useState(todo.priority || "medium");

  const markCompleted = (todo) => {
    dispatch(
      updateTodo({
        id: todo.id,
        title: todo.title,
        completed: completed === 0 ? 1 : 0,
        date: todo.date,
        updated: Date.now(),
        dueDate: todo.dueDate,
      })
    );
  };

  const saveEdit = () => {
    dispatch(
      updateTodo({
        id: todo.id,
        title: editText,
        completed: todo.completed,
        date: todo.date,
        updated: Date.now(),
        dueDate: editDueDate || null,
        priority: editPriority,
      })
    );
    setIsEditing(false);
  };

  const confirmDelete = (id) => {
    confirmAlert({
      title: "Confirm to delete",
      message: "Are you sure you want to delete this todo?",
      buttons: [
        {
          label: "Yes",
          onClick: () => dispatch(removeTodo(id))
        },
        {
          label: "No",
          onClick: () => {}
        }
      ]
    });
  };

  return (
    <li className="flex flex-col sm:flex-row sm:items-center justify-between border-b-2 border-gray-200 py-4 gap-4 hover:bg-gray-50 rounded-lg px-2 transition">
      <div className="flex items-center w-full">
        <span className="mr-4 text-gray-500">{index + 1}.</span>
        {isEditing ? (
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <input
              className="flex-grow p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
            />
            <input
              className="p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
            />
            <select
              className="p-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div className="flex space-x-2 mt-2 sm:mt-0">
              <button
                className="text-sm bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300 transition"
                onClick={saveEdit}
              >
                Save
              </button>
              <button
                className="text-sm bg-gray-500 text-white px-3 py-2 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
                onClick={() => {
                  setIsEditing(false);
                  setEditText(todo.title);
                  setEditDueDate(todo.dueDate || "");
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <span className={`mr-4 ${completed ? "line-through text-gray-500" : ""}`}>
            <span className="text-lg">{todo.title}</span>
            <p className="text-gray-500 text-sm italic">
              created : {new Date(todo.date).toLocaleString("id-ID")} |
              updated : {new Date(todo.updated).toLocaleString("id-ID")}
              {todo.dueDate && (
                <span> | due : {new Date(todo.dueDate).toLocaleDateString("id-ID")}</span>
              )}
              {todo.priority && (
                <span> | priority : 
                  <span className={`font-bold ${todo.priority === "high" ? "text-red-500" : todo.priority === "medium" ? "text-yellow-500" : "text-green-500"}`}>
                    {todo.priority}
                  </span>
                </span>
              )}
            </p>
          </span>
        )}
      </div>
      <div className="space-x-3 ml-8">
        <button
          className="mr-2 text-sm bg-blue-500 text-white sm:px-3 px-2 py-2 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 transition flex items-center justify-center"
          onClick={() => markCompleted(todo)}
        >
          {completed ? <FaToggleOff /> : <FaToggleOn />}
        </button>
        <button
          className="mr-2 text-sm bg-purple-500 text-white sm:px-3 px-2 py-2 rounded-lg hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-300 transition flex items-center justify-center"
          onClick={() => setIsEditing(true)}
        >
          <FaEdit />
        </button>
        <button
          className="mr-2 text-sm bg-red-500 text-white sm:px-3 px-2 py-2 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-300 transition flex items-center justify-center"
          onClick={() => confirmDelete(todo.id)}
        >
          <FaTrash />
        </button>
        {completed === 0 && (
          <button
            className="text-sm bg-green-500 text-white sm:px-3 px-2 py-2 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300 transition flex items-center justify-center"
            onClick={() => markCompleted(todo)}
          >
            <FaCheck />
          </button>
        )}
        {completed === 1 && (
          <button
            className="text-sm bg-yellow-500 text-white sm:px-3 px-2 py-2 rounded-lg hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition flex items-center justify-center"
            onClick={() => markCompleted(todo)}
          >
            <FaTimes />
          </button>
        )}
      </div>
    </li>
  );
};

TodoItem.propTypes = {
  todo: PropTypes.object.isRequired,
  index: PropTypes.number,
};

export default TodoItem;
