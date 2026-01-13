import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDo from './Components/Todo'

function App() {

  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState([
    {
      id: 1, name: "Learn React", completed: false
    },
    {
      id: 2, name: "Build", completed: false
    },
    {
      id: 3, name: "Test", completed: true
    }
  ]);

  const addTask = () => {
    if (newTask.trim() === '') return;

    const newTaskObj = {
      id: Date.now(),
      name: newTask,
      completed: false
    }
    setTasks([...tasks, newTaskObj]);
    setNewTask('');
  }

  const onDeleteTask = (taskId) => {
    setTasks(tasks?.filter((task) => task?.id !== taskId))
  }

  const onToggleComplete = (taskId) => {
    setTasks(tasks?.map((task) => task?.id === taskId ? { ...task, completed: !task.completed } : task))
  }



  return (
    <>
      <h1>ToDo App</h1>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <input type="text" placeholder='Add a new task'
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)} />
        <button onClick={addTask}>Add Task</button>
      </div>
      <ul>
        {tasks.map(task => (
          <ToDo task={task} onDelete={onDeleteTask}
            onToggleComplete={onToggleComplete} />
        ))}
      </ul>

    </>
  )
}

export default App
