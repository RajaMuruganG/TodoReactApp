import TaskItem from "./TaskItem";

const ToDo = ({ task, onDelete , onToggleComplete}) => {
    return (
        <li>
            <TaskItem task={task} onDelete={onDelete}
                onToggleComplete={onToggleComplete} />
        </li>
    );
}

export default ToDo;