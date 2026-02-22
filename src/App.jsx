import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import TodoList from "./components/TodoList";
import "./App.css"
import { useState } from "react"; 


function App(){

  const [taskList, setTaskList] = useState([
    {
      id: crypto.randomUUID(),
      task: "do the dishes",
      completed: false
    },
    {
      id: crypto.randomUUID(),
      task: "do some investments",
      completed: false
    }
  ])

  function inserttask(text){
    if(!text || !text.trim()) return
    const newTask = {
      id: crypto.randomUUID(),
      task: text,
      completed: false
    }
    setTaskList(prev => ([
      ...prev, newTask
    ]))
  }

  const deleteTask = id => {
    setTaskList(prev =>
      prev.filter(task => task.id !== id)
    )
  }

  // cambia el estado "completed" de una tarea concreta
  const toggleComplete = id => {
    setTaskList(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    )
  }

  const countComplete = taskList.filter(t => t.completed).length
  const countPending = taskList.filter(t => !t.completed).length
  
  return(
    <main>
        <header></header>
        <div>
            <TodoForm onAdd={inserttask}/>
                <div className="counts">
                    <h2>pendientes: {countPending} </h2>
                    <h2>hechas: {countComplete} </h2>
                    <h2>total: {taskList.length} </h2>
                </div>
            <TodoList
             tasks={taskList}
             onDelete={deleteTask}
             onToggle={toggleComplete}
             />
        </div>
    </main>
  )
}


export default App