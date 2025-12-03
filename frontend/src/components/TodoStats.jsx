import { useSelector } from "react-redux";

const TodoStats = () => {
  const todos = useSelector((state) => state.todos.data);

  // Calculate statistics
  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.completed === 1).length;
  const pendingTodos = totalTodos - completedTodos;
  const highPriorityTodos = todos.filter(todo => todo.priority === "high").length;
  const mediumPriorityTodos = todos.filter(todo => todo.priority === "medium").length;
  const lowPriorityTodos = todos.filter(todo => todo.priority === "low").length;
  
  // Calculate completion percentage
  const completionPercentage = totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  return (
    <div className="mt-8 p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Statistics</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-blue-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-blue-800">{totalTodos}</p>
          <p className="text-sm text-gray-600">Total</p>
        </div>
        <div className="bg-green-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-green-800">{completedTodos}</p>
          <p className="text-sm text-gray-600">Completed</p>
        </div>
        <div className="bg-yellow-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-yellow-800">{pendingTodos}</p>
          <p className="text-sm text-gray-600">Pending</p>
        </div>
        <div className="bg-red-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-red-800">{highPriorityTodos}</p>
          <p className="text-sm text-gray-600">High Priority</p>
        </div>
        <div className="bg-orange-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-orange-800">{mediumPriorityTodos}</p>
          <p className="text-sm text-gray-600">Medium Priority</p>
        </div>
        <div className="bg-green-100 p-3 rounded-lg text-center">
          <p className="text-2xl font-bold text-green-800">{lowPriorityTodos}</p>
          <p className="text-sm text-gray-600">Low Priority</p>
        </div>
      </div>
      <div className="mt-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">Completion Rate</span>
          <span className="text-sm font-medium text-gray-700">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-blue-600 h-2.5 rounded-full" 
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default TodoStats;