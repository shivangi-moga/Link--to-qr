
import { useState } from "react";

import frame1 from "../pages/frame1.png";
import frame2 from "../pages/frame2.png";
import frame3 from "../pages/frame3.png";
import frame4 from "../pages/frame4.png";
import frame5 from "../pages/frame5.png";
import frame6 from "../pages/frame6.png";

import "../pages/frame.css";

function QRPreview({ qrImage }) {

  const [selectedFrame, setSelectedFrame] = useState(frame1);

  const frames = [
    frame1,
    frame2,
    frame3,
    frame4,
    frame5,
    frame6
  ];

  return (

    <div className="frame-section">

      <h3>Choose Your Frame</h3>

      <div className="frame-options">

        {frames.map((frame, index) => (

          <img
            key={index}
            src={frame}
            alt={`Frame ${index + 1}`}
            className={`frame-option ${
              selectedFrame === frame ? "active-frame" : ""
            }`}
            onClick={() => setSelectedFrame(frame)}
          />

        ))}

      </div>

      <div className="frame-container">

        <img
          src={selectedFrame}
          className="qr-frame"
          alt="Selected Frame"
        />

        {qrImage && (

          <img
            src={qrImage}
            className="qr-inside-frame"
            alt="QR Code"
          />

        )}

      </div>

    </div>

  );
}

export default QRPreview;
