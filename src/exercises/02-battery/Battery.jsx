import { useState, useRef } from "react";
import "./Battery.css";

function Battery() {
  // State 및 Ref 선언
  const chargeCountRef = useRef(0);
  const timerId = useRef(null);

  const [percent, setPercent] = useState(40);
  const [historyCheck, setHistoryCheck] = useState(false);
  const [lastCharge, setLastCharge] = useState(0);
  const [changeList, setChangeList] = useState([]);
  const [started, setStarted] = useState(false);

  // 이벤트 핸들러 작성
  function start() {
    let left = percent;
    clearInterval(timerId.current);
    timerId.current = setInterval(() => {
      left -= 10;
      setPercent(left);
      if (left === 0) {
        setStarted(false);
        clearInterval(timerId.current);
        timerId.current = null;
      }
    }, 10000);
  }
  function cancel() {
    clearInterval(timerId.current);
    timerId.current = null;
  }
  function handleCharge() {
    setLastCharge(percent);
    setPercent((prev) => prev + 10);

    chargeCountRef.current += 1;

    const message = `충전 ${percent}%에서 ${percent + 10}%로 변경`;
    setChangeList((prev) => [...prev, message]);

    setHistoryCheck(false);
  }
  function handleUse() {
    setPercent((prev) => prev - 10);
    const message = `방전 ${percent}%에서 ${percent - 10}%로 변경`;
    setChangeList((prev) => [...prev, message]);
    setHistoryCheck(false);
  }
  function handleHistory() {
    setHistoryCheck((prev) => !prev);
  }
  function handleReset() {
    chargeCountRef.current = 0;
    setPercent(40);
    setHistoryCheck(false);
    setChangeList([]);
    clearInterval(timerId.current);
    timerId.current = null;
    setStarted(false);
  }

  function handlePower() {
    setHistoryCheck(false);
    if (percent === 0) return;
    if (!started) {
      setStarted(true);
      start();
    } else {
      setStarted(false);
      cancel();
    }
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{percent}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div
                className={`battery-cells ${percent <= 20 ? "red" : percent <= 50 ? "yellow" : "green"}`}
              >
                <span
                  className={`cell ${percent >= 10 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 20 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 30 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 40 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 50 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 60 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 70 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 80 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 90 ? "active" : ""}`}
                ></span>
                <span
                  className={`cell ${percent >= 100 ? "active" : ""}`}
                ></span>
              </div>
            </div>
            <div className="battery-terminal"></div>
          </div>
          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <p
            className={`battery-message ${percent <= 20 ? "red" : percent <= 50 ? "yellow" : "green"}`}
            aria-live="polite"
          >
            {percent === 0
              ? "배터리가 방전되었습니다."
              : percent <= 20
                ? "배터리가 부족합니다."
                : percent <= 50
                  ? "배터리 충전이 필요합니다."
                  : percent <= 90
                    ? "배터리 사용 가능"
                    : "충전이 완료되었습니다!"}
          </p>
        </section>
        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            disabled={percent === 0}
            onClick={handleUse}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>
          <button
            type="button"
            className="btn-charge"
            disabled={percent === 100}
            onClick={handleCharge}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>
        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={handleHistory}>
            충전 기록 확인
          </button>
          <button type="button" className="btn-reset" onClick={handleReset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>
        {/* 추가 미션 3. 아래 버튼의 주석을 풀고 전원이 켜지면 aria-pressed를 true로 바꿔 주세요. */}

        <button
          type="button"
          className="power"
          aria-pressed={started}
          onClick={handlePower}
        >
          {started ? "전원 끄기" : "전원 켜기"}
        </button>

        {/* 추가 미션 1, 2. 충전 기록 확인을 눌렀을 때만 아래 영역을 보여 주세요.
        미션 1은 p, 미션 2는 ol을 사용합니다. 예시 값은 실제 기록으로 바꿔
        주세요. */}
        <section className="record" hidden={!historyCheck}>
          <strong>누적 충전 {chargeCountRef.current}회</strong>
          <p>
            {chargeCountRef.current !== 0
              ? `마지막 충전 직전 ${lastCharge}%`
              : "충전 기록이 없습니다."}
          </p>
          <ol>
            {changeList.map((message) => (
              <li key={crypto.randomUUID()}>{message}</li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}

export default Battery;
