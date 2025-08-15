import React, { useState } from "react";

function App() {
  const [names, setNames] = useState([]);
  const [input, setInput] = useState("");
  const addName = () => {
    if (input) {
      setNames([...names, input]);
      setInput("");
    }
  };
  const deleteName = (index) => {
    setNames(names.filter((_, i) => i !== index));
  };

  return (
    <div className="container" style={{marginLeft: "30px"}}>
      <h1>Quản lý danh sách tên</h1>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="nhập tên..."
      />
      <button onClick={addName}>add</button>
      <ul>
        {names.map((name, i) => (
          <li key={i}>
            {name} <button onClick={() => deleteName(i)}>del</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
