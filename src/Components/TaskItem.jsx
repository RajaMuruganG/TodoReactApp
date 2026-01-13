

const TaskItem = ({ task, onDelete, onToggleComplete }) => {
    return (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <input type="checkbox" checked={task?.completed} onChange={() => onToggleComplete(task?.id)} />
            <span style={{ textDecoration: task?.completed ? 'line-through' : 'none' }} >{task.name}</span>
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    )
}

export default TaskItem;