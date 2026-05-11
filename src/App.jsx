import { useState, useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [inputValue, setInputValue] = useState("");

  const [filter, setFilter] = useState(() => {
    return localStorage.getItem("filter") || "all";
  });

  const [searchValue, setSearchValue] = useState("");

  const [editId, setEditId] = useState(null);

  // save tasks
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // save filter
  useEffect(() => {
    localStorage.setItem("filter", filter);
  }, [filter]);

  // filter tasks
  const filteredTasks = tasks.filter((task) => {
    const filterMatch = filter === "all" ? true : task.completed;

    const searchMatch = task.text
      .toLowerCase()
      .includes(searchValue.toLowerCase());

    return filterMatch && searchMatch;
  });

  // edit task
  function editTask(id) {
    const taskToEdit = tasks.find((task) => task.id === id);

    if (taskToEdit) {
      setInputValue(taskToEdit.text);

      setEditId(taskToEdit.id);
    }
  }

  // add or update task
  function addTask() {
    if (inputValue.trim() === "") return;

    // update
    if (editId !== null) {
      const updatedTasks = tasks.map((task) => {
        if (task.id === editId) {
          return {
            ...task,
            text: inputValue,
          };
        }

        return task;
      });

      setTasks(updatedTasks);

      setEditId(null);

      setInputValue("");

      return;
    }

    // add
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setInputValue("");
  }

  // enter key
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      addTask();
    }
  }

  // completed
  function toggleCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  // delete task
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#111827] rounded-3xl p-6 md:p-8 shadow-2xl border border-gray-800">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-3">
            Todo App
          </h1>

          <p className="text-gray-400 text-sm md:text-base">
            Organize your tasks and boost productivity
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter a new task..."
            className="
              flex-1
              bg-[#1f2937]
              text-white
              placeholder:text-gray-500
              border border-gray-700
              rounded-2xl
              px-4
              py-3
              outline-none
              focus:border-blue-500
              transition
            "
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button
            onClick={addTask}
            className="
              bg-blue-600
              hover:bg-blue-700
              transition
              text-white
              font-semibold
              px-6
              py-3
              rounded-2xl
            "
          >
            {editId !== null ? "Save Task" : "Add Task"}
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`
              px-5
              py-2
              rounded-xl
              font-medium
              transition

              ${
                filter === "all"
                  ? "bg-white text-black"
                  : "bg-[#1f2937] text-white border border-gray-700"
              }
            `}
          >
            All
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`
              px-5
              py-2
              rounded-xl
              font-medium
              transition

              ${
                filter === "completed"
                  ? "bg-white text-black"
                  : "bg-[#1f2937] text-white border border-gray-700"
              }
            `}
          >
            Completed
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search tasks..."
            className="
              w-full
              bg-[#1f2937]
              text-white
              placeholder:text-gray-500
              border border-gray-700
              rounded-2xl
              px-4
              py-3
              outline-none
              focus:border-purple-500
              transition
            "
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>

        {/* Counter */}
        <div className="mt-8 text-center text-white text-sm my-4">
          You have {filteredTasks.length} tasks today
        </div>

        {/* Tasks */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <div
                className={`
          rounded-2xl
          p-4
          flex
          flex-col
          gap-4
          border
          transition

          ${
            editId === task.id
              ? "bg-yellow-900/20 border-yellow-500 ring-1 ring-yellow-500"
              : task.completed
                ? "bg-green-900/20 border-green-700"
                : "bg-[#1f2937] border-gray-700"
          }
        `}
              >
                {/* Top */}
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleCompleted(task.id)}
                    className={`
              w-5 h-5 mt-1 shrink-0

              ${task.completed ? "accent-green-500" : "accent-blue-500"}
            `}
                  />

                  <p
                    className={`
              text-lg
              transition
              break-words
              overflow-hidden
              flex-1

              ${task.completed ? "line-through text-gray-500" : "text-white"}
            `}
                  >
                    {task.text}
                  </p>
                </div>

                {/* Bottom */}
                <div className="flex items-center gap-2 justify-end">
                  <button
                    onClick={() => editTask(task.id)}
                    className="
              bg-yellow-500
              hover:bg-yellow-600
              transition
              text-white
              px-4
              py-2
              rounded-xl
            "
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="
              bg-red-500
              hover:bg-red-600
              transition
              text-white
              px-4
              py-2
              rounded-xl
            "
                  >
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
