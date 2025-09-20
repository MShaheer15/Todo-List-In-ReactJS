import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setshowFinished] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(todoString);
      setTodos(todos);
    }
  }, []);

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const toggleFinished = () => {
    setshowFinished(!showFinished);
  };

  const handleEdit = (e, id) => {
    let t = todos.filter((i) => i.id === id);
    setTodo(t[0].todo);
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleDelete = (e, id) => {
    let newTodos = todos.filter((item) => item.id !== id);
    setTodos(newTodos);
    saveToLS();
  };

  const handleAdd = () => {
    if (todo.length > 3) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo("");
      saveToLS();
    }
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex((item) => item.id === id);
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS();
  };

  return (
    <>
      <Navbar />
      <div className="mx-3 md:container md:mx-auto my-10 rounded-2xl p-8 bg-gradient-to-br from-violet-200 to-violet-100 shadow-lg min-h-[80vh] md:w-[40%]">
        {/* Title */}
        <h1 className="font-extrabold text-center text-4xl text-violet-900 drop-shadow-md">
          iTask 📋
        </h1>
        <p className="text-center text-gray-600 mt-2">
          Manage your todos in one place
        </p>

        {/* Add Todo Section */}
        <div className="addTodo my-8 flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-violet-800">Add a Todo</h2>
          <div className="flex gap-3">
            <input
              onChange={handleChange}
              value={todo}
              type="text"
              placeholder="Write your task..."
              className="w-full rounded-full border border-gray-300 px-5 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
            />
            <button
              onClick={handleAdd}
              disabled={todo.length <= 3}
              className="bg-violet-700 px-5 py-2 rounded-full text-white font-bold hover:bg-violet-900 transition disabled:bg-gray-400"
            >
              Save
            </button>
          </div>
        </div>

        {/* Show Finished Toggle */}
        <div className="flex items-center gap-2 my-4">
          <input
            id="show"
            onChange={toggleFinished}
            type="checkbox"
            checked={showFinished}
            className="w-4 h-4 accent-violet-700"
          />
          <label htmlFor="show" className="text-gray-700 font-medium">
            Show Finished
          </label>
        </div>

        <div className="h-[1px] bg-gray-300 w-[90%] mx-auto my-4"></div>

        {/* Todos List */}
        <h2 className="text-xl font-semibold text-violet-800">Your Todos</h2>
        <div className="todos mt-4 space-y-3">
          {todos.length === 0 && (
            <div className="text-gray-500 italic text-center py-4">
              No Todos to display
            </div>
          )}

          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item.id}
                  className="todo flex justify-between items-center bg-white p-4 rounded-xl shadow hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <input
                      name={item.id}
                      onChange={handleCheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      className="w-5 h-5 accent-violet-700"
                    />
                    <div
                      className={`${
                        item.isCompleted
                          ? "line-through text-gray-500"
                          : "text-gray-800"
                      } font-medium`}
                    >
                      {item.todo}
                    </div>
                  </div>
                  <div className="buttons flex gap-2">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded-lg transition"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-lg transition"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
