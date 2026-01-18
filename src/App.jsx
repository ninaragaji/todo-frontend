import { useEffect, useState } from "react";



function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  
const API_URL = "https://localhost:7298/api/todo";


  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  function addTodo() {
    if (!title.trim()) return;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, isCompleted: false }),
    })
      .then(res => res.json())
      .then(newTodo => {
        setTodos([...todos, newTodo]);
        setTitle("");
      });
  }

  function toggleTodo(todo) {
    const id = todo.id ?? todo.Id;

    fetch(`${API_URL}/${id}`, { method: "PUT" })
      .then(res => res.json())
      .then(updatedTodo => {
        setTodos(
          todos.map(t =>
            (t.id ?? t.Id) === id ? updatedTodo : t
          )
        );
      });
  }

  function deleteTodo(id) {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() =>
        setTodos(todos.filter(t => (t.id ?? t.Id) !== id))
      );
  }

  const filteredTodos = todos.filter(t =>
    (t.title ?? t.Title)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="app-title">Todo App</h2>


<h4 className="section-title">Create task</h4>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTodo}>Add</button>

      <br /><br />
<h4 className="section-title search-title" data-test="search-title">
  Search
</h4>


      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search task"
      />

      <br /><br />

      
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Done</th>
            <th>Title</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {filteredTodos.map(todo => {
            const id = todo.id ?? todo.Id;
            const text = todo.title ?? todo.Title;
            const completed = todo.isCompleted ?? todo.IsCompleted;

            return (
              <tr key={id}>
                <td>
                  <input
                    type="checkbox"
                    checked={completed}
                    onChange={() => toggleTodo(todo)}
                  />
                </td>
                <td>{text}</td>
                <td>
                  <button onClick={() => deleteTodo(id)}>X</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
