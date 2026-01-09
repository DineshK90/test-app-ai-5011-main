import React, { useState } from "react";

const Triangle = () => {
  const [base, setBase] = useState("");
  const [height, setHeight] = useState("");
  const [area, setArea] = useState(null);

  const calculateArea = () => {
    if (base > 0 && height > 0) {
      setArea((base * height) / 2);
    } else {
      setArea(null);
    }
  };

  // Scale values for SVG display
  const maxSize = 200;
  const scale = Math.min(
    maxSize / base || 1,
    maxSize / height || 1
  );

  const scaledBase = base * scale;
  const scaledHeight = height * scale;

  return (
    <div className="container mt-5" style={{ maxWidth: "650px" }}>
      <h2 className="text-center mb-4">Triangle Area Solver</h2>

      <div className="mb-3">
        <label className="form-label fw-bold">Base:</label>
        <input
          type="number"
          className="form-control"
          value={base}
          onChange={(e) => setBase(Number(e.target.value))}
          min="0"
          placeholder="Enter base"
        />
      </div>

      <div className="mb-4">
        <label className="form-label fw-bold">Height:</label>
        <input
          type="number"
          className="form-control"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
          min="0"
          placeholder="Enter height"
        />
      </div>

      <button
        className="btn btn-primary w-100 mb-4"
        onClick={calculateArea}
      >
        Calculate Area
      </button>

      {area !== null && (
        <>
          <div className="border-top pt-3 mb-4">
            <h5 className="fw-bold">Results:</h5>
            <ul className="list-group">
              <li className="list-group-item">
                <strong>Base:</strong> {base}
              </li>
              <li className="list-group-item">
                <strong>Height:</strong> {height}
              </li>
              <li className="list-group-item">
                <strong>Area:</strong> {area}
              </li>
            </ul>
          </div>

          <div className="text-center">
            <h5 className="fw-bold mb-3">Triangle Visualization</h5>

            <svg
  width="260"
  height="260"
  viewBox="0 0 260 260"
  className="border rounded bg-light"
>
  {/* Triangle */}
  <polygon
    points={`40,220 ${40 + scaledBase},220 40,${220 - scaledHeight}`}
    fill="#0d6efd"
    opacity="0.7"
  />

  {/* Base label */}
  <text
    x={40 + scaledBase / 2}
    y={245}
    textAnchor="middle"
    fontSize="12"
  >
    Base
  </text>

  {/* Height label (fixed positioning) */}
  <text
    x="15"
    y={220 - scaledHeight / 2}
    fontSize="12"
    transform={`rotate(-90 15 ${220 - scaledHeight / 2})`}
    textAnchor="middle"
  >
    Height
  </text>
</svg>

          </div>
        </>
      )}
    </div>
  );
};

export default Triangle;
