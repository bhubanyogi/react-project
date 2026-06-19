import { useState, useEffect } from "react";

function EffectPage() {

  const [time, setTime] =
    useState(new Date().toLocaleTimeString());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString()
      );
    }, 1000);

    return () => clearInterval(timer);

  }, []);

  return (
    <div className="container">
      <h1>useEffect Demonstration</h1>

      <h2>{time}</h2>
    </div>
  );
}

export default EffectPage;