function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <button type="button" className="checkbox" onClick={onToggle}>
        {task.completed ? '✔' : '○'}
      </button>
      <div className="task-content">
        <p>{task.title}</p>
        <span className="task-date">Créée le {new Date(task.created_at).toLocaleDateString()}</span>
      </div>
      <button type="button" className="delete-button" onClick={onDelete}>
        Supprimer
      </button>
    </li>
  )
}

export default TaskItem
