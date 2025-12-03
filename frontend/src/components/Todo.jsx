import { useState } from "react";
import { BsPlus, BsSearch } from "react-icons/bs";
import TodoList from "./TodoList.jsx";
import { useDispatch } from "react-redux";
import { insertTodo, searchTodos } from "../features/TodoSlice.js";

const Todo = () => {
  const [newTodoText, setNewTodoText] = useState("");
  const [newTodoDueDate, setNewTodoDueDate] = useState("");
  const [newTodoPriority, setNewTodoPriority] = useState("medium"); // low, medium, high
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const dispatch = useDispatch();

  const handleAddTodoClick = () => {
    if (newTodoText) {
      dispatch(
        insertTodo({
          title: newTodoText,
          completed: 0,
          date: Date.now(),
          updated: Date.now(),
          dueDate: newTodoDueDate || null,
          priority: newTodoPriority,
        })
      );
      setNewTodoText(""); // Clear the input after adding the todo
      setNewTodoDueDate(""); // Clear the due date input
      setNewTodoPriority("medium"); // Reset priority to default
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    dispatch(searchTodos(e.target.value)); // Dispatch search directly on change
  };

  return (
    <div className="max-w-4xl mx-auto sm:mt-8 p-4 md:p-6 bg-gray-50 rounded-lg shadow-lg">
      <h2 className="mt-3 mb-6 text-2xl md:text-3xl font-bold text-center uppercase text-gray-800">Todo APP</h2>
      <div className="flex flex-col sm:flex-row gap-2 w-full mb-4">
        <input
          id="addTodoInput"
          className="flex-grow p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          type="text"
          placeholder="Add Todo"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
        />
        <input
          id="addTodoDueDate"
          className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          type="date"
          value={newTodoDueDate}
          onChange={(e) => setNewTodoDueDate(e.target.value)}
        />
        <select
          id="addTodoPriority"
          className="p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
          value={newTodoPriority}
          onChange={(e) => setNewTodoPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button
          className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 transition flex items-center justify-center"
          onClick={handleAddTodoClick}
        >
          <BsPlus size={20} />
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center mb-4">
          <input
            className="flex-grow p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
            type="text"
            placeholder="Search Todos"
            value={searchTerm}
            onChange={handleSearchChange} // Trigger search on input change
          />
          <button
            className="ml-4 p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 transition flex items-center justify-center"
            onClick={() => dispatch(searchTodos(searchTerm))} // Optional: Search on button click if needed
          >
            <BsSearch size={20} />
          </button>
        </div>
        
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button 
            className={`px-4 py-2 rounded-lg transition ${filter === "all" ? "bg-blue-500 text-white shadow-md" : "bg-gray-200 hover:bg-gray-300"}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`px-4 py-2 rounded-lg transition ${filter === "active" ? "bg-blue-500 text-white shadow-md" : "bg-gray-200 hover:bg-gray-300"}`}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button 
            className={`px-4 py-2 rounded-lg transition ${filter === "completed" ? "bg-blue-500 text-white shadow-md" : "bg-gray-200 hover:bg-gray-300"}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      <TodoList filter={filter} />
    </div>
  );
};

export default Todo;
