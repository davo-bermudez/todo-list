import TodoItem from "./TodoItem";
function TodoList({tasks = [], onDelete, onToggle}){ //se crea la lista como prop de la funcion
    return(
        <section>
            <ul>
                {tasks.map(t => (
                    <TodoItem
                    key={t.id}
                    task={t}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    />
                ))}
            </ul>
        </section>
    )
}

export default TodoList