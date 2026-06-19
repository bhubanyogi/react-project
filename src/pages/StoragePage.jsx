import { useState, useEffect } from "react";

function StoragePage() {

  const [username, setUsername] =
    useState("");

  useEffect(() => {

    const saved =
      localStorage.getItem("username");

    if (saved) {
      setUsername(saved);
    }

  }, []);

  const saveData = () => {

    localStorage.setItem(
      "username",
      username
    );

    alert("Saved Successfully");
  };

  return (
    <div className="container">

      <h1>LocalStorage Demonstration</h1>

      <input
        type="text"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <button onClick={saveData}>
        Save
      </button>

      <h3>Stored Name: {username}</h3>

    </div>
  );
}

export default StoragePage;