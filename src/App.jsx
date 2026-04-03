import { useEffect, useState } from 'react'
import './App.css'
import TaskInput from './components/TaskInput.jsx'
import TaskList from './components/TaskList.jsx'

const STORAGE_KEY = 'hermes-tasks'
const FILTERS = ['Toutes', 'Terminées', 'En cours']

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('Toutes')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setTasks(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title) => {
    const trimmed = title.trim()
    if (!trimmed) return

    const newTask = {
      id: Date.now(),
      title: trimmed,
      completed: false,
      created_at: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Terminées') return task.completed
    if (filter === 'En cours') return !task.completed
    return true
  })

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="app-label">Hermes</p>
        <h1>Tableau de productivité</h1>
        <p className="app-description">
          Gère tes tâches avec React, localStorage et composants simples.
        </p>
      </header>

      <TaskInput onAddTask={addTask} />

      <div className="filter-panel">
        {FILTERS.map((label) => (
          <button
            key={label}
            type="button"
            className={`filter-button ${filter === label ? 'active' : ''}`}
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>

      <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  )
}

export default App
