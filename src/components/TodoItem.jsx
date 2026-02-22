function TodoItem({task, onDelete, onToggle}){
    return(
            <li className="contask">

                 <p style={
                    { textDecoration: task.completed ? "line-through" : "none", 
                      opacity: task.completed ? 0.5 : 1
                    }
                  
                    }>
                   {task.task}
                 </p>
                 <p>{task.id.slice(0,6)}</p>
                 <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    />
                 <button onClick={() => onDelete(task.id)}>❌</button>
            </li>
    )
}

export default TodoItem