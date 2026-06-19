import { useState } from "react";

function StatePage() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <div className="container">

      <h1>useState Demonstration</h1>

      <h2>Counter: {count}</h2>

      <button
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>

      <button
        onClick={() => setCount(count - 1)}
      >
        Decrease
      </button>

      <hr />

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <h3>Hello {name}</h3>

    </div>
  );
}

export default StatePage;