import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  const [lightCount, setLightCount] = useState(0);

  function forwardActive() {
    setLightCount((prev) => (prev + 1) % 3);
  }

  function backwardActive() {
    setLightCount((prev) => (prev + 2) % 3);
  }

  function resetActive() {
    setLightCount(0);
  }

  return (
    <main
      className={`traffic-app ${
        lightCount === 0 ? "red" : lightCount === 1 ? "yellow" : "green"
      } `}
    >
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${lightCount === 0 ? "active" : ""}`}></div>
        <div
          className={`light yellow ${lightCount === 1 ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${lightCount === 2 ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">
        {lightCount === 0
          ? "멈추세요!"
          : lightCount === 1
            ? "주의하세요!"
            : "출발하세요!"}
      </p>

      <div className="actions">
        <button type="button" onClick={forwardActive}>
          신호 변경하기
        </button>
        <button type="button" onClick={backwardActive}>
          신호 되돌리기
        </button>
        <button type="button" onClick={resetActive}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
