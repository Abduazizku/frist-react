
const List = (props) => {
     return (
          <ul>
               {props.todos.map((todo) => (
                    <li key={todo.id}>
                         <input type="checkbox" checked={todo.complated} onChange={()=> props.toggleTodo(todo.id)} />
                         <span style={{textDecoration: todo.complted ? 'line-through': "none"}}>
                              
                              {todo.id} {todo.todo}</span>
                         <button onClick={() => props.deleteFn(todo.id)} title='delete'>Delete</button>

                    </li>
               ))}
          </ul>
     )
}

export default List;
