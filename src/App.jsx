import { useState } from "react";

function App() {
  const [isOn, setIsOn] = useState(false); 

  function toggleBulb() {
    setIsOn(!isOn); 
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{isOn ? "💡 Bulb is ON" : "💡 Bulb is OFF"}</h1>
      <button onClick={toggleBulb}>
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default App;
