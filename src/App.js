import React, { useState, useRef } from "react";
import "./App.css";

export default function App() {
  const [list, setList] = useState([]);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [infoText, setInfoText] = useState(
    "Welcome! Start building your Linked List 🌿"
  );
  const [actionMode, setActionMode] = useState(null); // 'insert-anywhere' or 'delete-anywhere'

  const valueRef = useRef();
  const posRef = useRef();

  const flash = (msg) => {
    setInfoText(msg);
    setTimeout(() => setHighlightIndex(-1), 1500);
  };

  const describe = (arr) => {
    if (arr.length === 0) return "List is empty.";
    if (arr.length === 1)
      return `${arr[0]} is the HEAD & TAIL (points to NULL).`;
    const head = arr[0];
    const tail = arr[arr.length - 1];
    return `${head} is the HEAD, ${tail} is the TAIL. ${head} contains pointer address of ${arr[1]}, and ${tail} points to NULL.`;
  };

  // INSERT AT START
  const insertAtStart = () => {
    const val = valueRef.current.value.trim();
    if (!val) return alert("Enter a value!");
    setList([val, ...list]);
    flash(`${val} inserted at START. ${val} becomes new HEAD.`);
    setActionMode(null);
  };

  // INSERT AT END
  const insertAtEnd = () => {
    const val = valueRef.current.value.trim();
    if (!val) return alert("Enter a value!");
    setList([...list, val]);
    flash(`${val} inserted at END. ${val} becomes new TAIL.`);
    setActionMode(null);
  };

  // INSERT ANYWHERE (2-step)
  const insertAnywhere = () => {
    if (actionMode === "insert-anywhere") {
      const val = valueRef.current.value.trim();
      const pos = parseInt(posRef.current.value);
      if (!val) return alert("Enter a value!");
      if (isNaN(pos) || pos < 1 || pos > list.length + 1)
        return alert("Invalid position!");

      const newList = [...list];
      newList.splice(pos - 1, 0, val);
      setList(newList);
      flash(`${val} inserted at position ${pos}.`);
      setActionMode(null);
    } else {
      setActionMode("insert-anywhere");
    }
  };

  // DELETE AT START
  const deleteAtStart = () => {
    if (list.length === 0) return alert("List is empty!");
    const removed = list[0];
    setList(list.slice(1));
    flash(`${removed} deleted from START.`);
    setActionMode(null);
  };

  // DELETE AT END
  const deleteAtEnd = () => {
    if (list.length === 0) return alert("List is empty!");
    const removed = list[list.length - 1];
    setList(list.slice(0, -1));
    flash(`${removed} deleted from END.`);
    setActionMode(null);
  };

  // DELETE ANYWHERE (2-step)
  const deleteAnywhere = () => {
    if (actionMode === "delete-anywhere") {
      const pos = parseInt(posRef.current.value);
      if (list.length === 0) return alert("List is empty!");
      if (isNaN(pos) || pos < 1 || pos > list.length)
        return alert("Invalid position!");
      const removed = list[pos - 1];
      const newList = [...list];
      newList.splice(pos - 1, 1);
      setList(newList);
      flash(`${removed} deleted from position ${pos}.`);
      setActionMode(null);
    } else {
      setActionMode("delete-anywhere");
    }
  };

  // SEARCH NODE
  const searchNode = () => {
    const val = valueRef.current.value.trim();
    if (!val) return alert("Enter value to search!");
    const idx = list.indexOf(val);
    if (idx === -1) return flash(`${val} not found!`);
    setHighlightIndex(idx);
    flash(`${val} found at position ${idx + 1}.`);
    setActionMode(null);
  };

  return (
    <div className="App">
      <h1 className="heading"> Linked List Visualizer</h1>

      <div className="inputs">
        <input ref={valueRef} type="text" placeholder="Enter value" />
        {(actionMode === "insert-anywhere" || actionMode === "delete-anywhere") && (
          <input ref={posRef} type="number" placeholder="Position" />
        )}
      </div>

      <div className="btn-grid">
        <button onClick={insertAtStart}>Insert at Start</button>
        <button onClick={insertAtEnd}>Insert at End</button>
        <button onClick={insertAnywhere}>
          {actionMode === "insert-anywhere" ? "Confirm Insert" : "Insert Anywhere"}
        </button>

        <button className="danger" onClick={deleteAtStart}>
          Delete at Start
        </button>
        <button className="danger" onClick={deleteAtEnd}>
          Delete at End
        </button>
        <button className="danger" onClick={deleteAnywhere}>
          {actionMode === "delete-anywhere" ? "Confirm Delete" : "Delete Anywhere"}
        </button>

        <button className="neutral" onClick={searchNode}>
          Search
        </button>
      </div>

<div className="list-container">
  {list.length === 0 ? (
    <div className="empty">Empty Linked List</div>
  ) : (
    list.map((val, i) => {
      const nextVal = list[i + 1];
      const isHead = i === 0;
      const isTail = i === list.length - 1;

      return (
        <div key={i} className="node-wrapper">
          <div className="labels">
            {list.length === 1
              ? "HEAD & TAIL"
              : isHead
              ? "HEAD"
              : isTail
              ? "TAIL"
              : ""}
          </div>

          <div
            className={`node ${highlightIndex === i ? "highlight" : ""}`}
          >
            <div className="node-box">
              <div className="node-data">{val}</div>
              <div className="node-link">
                {isTail ? "NULL" : `addr(${nextVal})`}
              </div>
            </div>

            {i < list.length - 1 && <div className="arrow"></div>}
          </div>
        </div>
      );
    })
  )}
</div>

      <div className="info-text">
        {list.length > 0 ? `${infoText} — ${describe(list)}` : infoText}
      </div>
    </div>
  );
}
