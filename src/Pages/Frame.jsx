
import { useState } from "react";
import "./Frame.css";

function Frame({ qrImage }) {

  const [selectedFrame, setSelectedFrame] = useState(1);

  const frames = [
  "/frame1.jpg",
  "/frame2.jpg",
  "/frame3.jpg",
  "/frame4.jpg",
  "/frame5.png",
  "/frame6.png"
];

  return (
    <div className="frame-section">

      <h2>Choose Your Frame</h2>

      <p>Select a frame for your QR Code</p>

      <div className="frame-list">

        {frames.map((frame, index) => (

          <div
            className={`frame-option ${
              selectedFrame === index + 1 ? "active-frame" : ""
            }`}
            key={index}
            onClick={() => setSelectedFrame(index + 1)}
          >

            <img src={frame} alt={`Frame ${index + 1}`} />

            <span>Frame {index + 1}</span>

          </div>

        ))}

      </div>

      <div className="frame-preview">

        <h3>Frame Preview</h3>

        <div className="qr-frame">

          {qrImage && (
            <img
              src={qrImage}
              className="frame-qr"
              alt="QR Code"
            />
          )}

          <img
            src={frames[selectedFrame - 1]}
            className="selected-frame"
            alt="Selected Frame"
          />

        </div>

      </div>

    </div>
  );
}

export default Frame;
