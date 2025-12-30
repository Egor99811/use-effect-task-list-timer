import React, { useEffect } from "react";

export function TitleSync() {
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    document.title = `You clicked ${count} times`;
  }, [count]);

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <h3>Task 03 — Title Sync</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  );
}