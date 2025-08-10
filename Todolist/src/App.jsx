import { useState } from 'react';
import './index.css';

function App() {
  const [items, setItems] = useState([]);

  return (
    <div className="app-container">
      {/* Todo list */}
      <div className="todo-list">
        {items.map((item, index) => (
          <div className="todo-item" key={index}>
            <button
              className="delete-btn"
              onClick={() =>
                setItems(items.filter((_, ind) => ind !== index))
              }
            >
              ❌
            </button>
            {item}
          </div>
        ))}
      </div>

      {/* Notepad-style form */}
      <form
        className="notepad-form"
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          setItems((prevItems) => [...prevItems, formData.get('todo')]);
          e.currentTarget.reset();
        }}
      >
        <textarea
          name="todo"
          placeholder="Write your note here..."
          required
        ></textarea>
        <button className='btn1' type="submit">Add Note</button>
      </form>
    </div>
  );
}

export default App;
