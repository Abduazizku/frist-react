import { useEffect, useState } from "react"
import Button from "../Button/Button"
import Input from "../Input/Input"
import './style.css'
import List from "../List/List"

const Form = () => {
     const [value, setValue] = useState("");
     const [todos, setTodos] = useState([]);

     function addTodo() {
          const newTodo = {
               id: Date.now,
               todo: value,
               completed: false,
          };
          const toggleTodo = (id) => {
               setTodos(
                    todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
               )
          }
         
     }
     
     function deleteFn(id) {
          const deletedTodos = todos.filter((todo) => todo.id !== id);
          setTodos(deletedTodos);

     }

   
     return (
          <div className="form">
               <h1>Todos</h1>
               <Input
                    setValue={setValue}
                    value={value}
                    type="text"
                    label="Todo"
                    pl="Todo pl"
                    toggleTodo={toggleTodo}
               />
               <Button onClick={addTodo} title='Click' />


               <List todos={todos}   deleteFn={deleteFn}
               />
          </div>
     )
}

export default Form;

