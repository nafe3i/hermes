import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!title.trim()) return
    onAddTask(title)
    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="new-task" className="visually-hidden">
        Nouvelle tâche
      </label>
      <input
        id="new-task"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Ajouter une nouvelle tâche..."
      />
      <button type="submit">Ajouter</button>
    </form>
  )
}

export default TaskInput
