import { useState } from "react";
function TodoForm( {onAdd} ){
    const [text, settext] = useState("")

    function extraer(event){
        settext(event.target.value)
    }
    function handleSubmit(e){
        e.preventDefault()
        if(!text || !text.trim()) return
        onAdd && onAdd(text)
        settext("")
    }

    return(
        <div>
            <form 
                onSubmit={handleSubmit}
                action="">
                <input 
                    className="impu"
                    type="text" 
                    name="insert"
                    value={text}
                    onChange={extraer}
                    placeholder="enter the task"/>
                <button type="submit"
                 >add task</button>
            </form>
        </div>
    )
}

export default TodoForm