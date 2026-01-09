import React, { useState } from "react";

const Counter = () => {
  const [entryCount, setEntryCount] = useState(0);
  const [exitCount, setExitCount] = useState(0);
  const [history, setHistory] = useState([]);

  const addToHistory = (type) => {
    const newAction = {
      type,
      time: new Date().toLocaleTimeString(),
    };

    setHistory((prev) => [newAction, ...prev].slice(0, 10));
  };

  const updateEntry = () => {
    setEntryCount((prev) => prev + 1);
    addToHistory("Entry");
  };

  const updateExit = () => {
    setExitCount((prev) => prev + 1);
    addToHistory("Exit");
  };

  return (
    <div
      className="container mt-4 p-4 border rounded bg-light"
      style={{ maxWidth: "500px", textAlign: "center" }}
    >
      <h1 className="mb-4">Counter</h1>

      <div className="mb-4">
        <p className="fs-5">
          <strong>Entries:</strong>{" "}
          <span className="text-success fw-bold">{entryCount}</span>
        </p>
        <button
          className="btn btn-success px-4"
          onClick={updateEntry}
          aria-label="Add an entry"
        >
          Add Entry
        </button>
      </div>

      <div className="mb-4">
        <p className="fs-5">
          <strong>Exits:</strong>{" "}
          <span className="text-danger fw-bold">{exitCount}</span>
        </p>
        <button
          className="btn btn-danger px-4"
          onClick={updateExit}
          aria-label="Add an exit"
        >
          Add Exit
        </button>
      </div>

      {/* Action History Table */}
      <div className="mt-4">
        <h5 className="mb-3">Last 10 Actions</h5>

        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Action</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No actions yet
                </td>
              </tr>
            ) : (
              history.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <span
                      className={`badge ${
                        item.type === "Entry"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td>{item.time}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Counter;
