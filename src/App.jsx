import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState("");
  const [inputDescValue, setInputDescValue] = useState("");
  const [inputDescChangeValue, setInputDescChangeValue] = useState("")

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleTasks() {
    if (inputValue.trim() == "") return;
    setTasks((prevTasks) => [
      ...prevTasks,
      { text: inputValue, description: inputDescValue, completed: false, editingMode: false },
    ]);
  }

  function deleteTask(indexDel) {
    setTasks((prevTasks) =>
      prevTasks.filter((task, index) => index !== indexDel),
    );
  }

  function changeStatus(indexToChange) {
    setTasks((prevTasks) =>
      prevTasks.map((task, index) =>
        index === indexToChange
          ? { ...task, completed: !task.completed }
          : task,
      ),
    );
  }

  function changeText(indexToChange) {
    setTasks((prevTasks) =>
      prevTasks.map((task, index) =>
        index === indexToChange ? { ...task, description: inputDescChangeValue } : task,
      ),
    );
  }
  

  function changeMode(indexToChange) {
    setTasks((prevTasks) =>
      prevTasks.map((task, index) =>
        index === indexToChange
          ? { ...task, editingMode: !task.editingMode }
          : task,
      ),
    );
    
  }

  return (
    <div className="app">
      <p>PLANNER 3000</p>
      <hr />
      <div className="inputBlock">
        <p>Название</p>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      </div>
      <div className="inputBlock">
        <p>Описание</p>
      <textarea style={{height: '70px' , width: '350px'}} value={inputDescValue} onChange={(e) => setInputDescValue(e.target.value)}/>
      </div>
        <button onClick={handleTasks}>Добавить задачу</button>
        <hr />
      <ul>
        {tasks.map((task, index) => (
            <li key={index}
            className={task.completed ? "taskComplete" : ""}>
              Задача {index + 1}:{task.text}
              <hr />
              <p>{task.description}</p>
              <div className="blockButtons">
              
              <textarea
                className={task.editingMode ? "" : "unvisible"}
                onChange={(e) => setInputDescChangeValue(e.target.value)}
              />
              <button
                className={task.completed ? "buttonTrue" : "buttonFalse" , task.editingMode ? "unvisible" : ""}
                onClick={() => changeStatus(index)}
              >
                {task.completed ? "✔️" : "❌"}
              </button>
              <button
                className={task.editingMode ? "" : "unvisible"}
                onClick={() => {
                  changeText(index);
                  changeMode(index);
                }}
              >
                Replace 
              </button>
              <button
                className={task.editingMode ? "" : "unvisible"}
                onClick={() => {
                  changeMode(index);
                }}
              >
                ↪️
              </button>
              <button
                className={task.editingMode ? "unvisible" : ""}
                onClick={() => changeMode(index)}
              >
                ✏️
              </button>
              <button className={task.editingMode ? "unvisible" : ""} onClick={() => deleteTask(index)}>🗑️</button>
              </div>
            </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
