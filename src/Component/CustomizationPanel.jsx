
import { useState } from "react";
import "./customizationPanel.css";

function CustomizationPanel({
  qrColor,
  setQrColor,
  bgColor,
  setBgColor,
  bgMode,
  setBgMode,
  frames,
  selectedFrame,
  setSelectedFrame
}) {

  const [activeTab, setActiveTab] = useState("Colors & BG");

  const qrColors = [
    "#0F172A",
    "#4F46E5",
    "#059669",
    "#DB2777",
    "#D97706",
    "#FFFFFF"
  ];

  const bgColors = [
    "#FFFFFF",
    "#FFFDE7",
    "#EEF2FF",
    "#ECFDF5",
    "#FDF2F8",
    "#0F172A"
  ];

  return (

    <div className="custom-card">

      {/* TABS */}

      <div className="tabs">

        <button
          className={activeTab === "Colors & BG" ? "active-tab" : ""}
          onClick={() => setActiveTab("Colors & BG")}
        >
          ◉ Colors & BG
        </button>

        <button
          className={activeTab === "Shapes" ? "active-tab" : ""}
          onClick={() => setActiveTab("Shapes")}
        >
          Shapes
        </button>

        <button
          className={activeTab === "Logo" ? "active-tab" : ""}
          onClick={() => setActiveTab("Logo")}
        >
          Logo
        </button>

        <button
          className={activeTab === "Frames" ? "active-tab" : ""}
          onClick={() => setActiveTab("Frames")}
        >
          Frames
        </button>

      </div>


      {/* CUSTOMIZATION CONTENT */}

      <div className="custom-content">


        {/* COLORS & BACKGROUND */}

        {activeTab === "Colors & BG" && (

          <>

            <div className="color-section">

              <h3>QR Dots Color & Gradient</h3>

              <div className="color-options">

                <div className="color-list">

                  {qrColors.map((color) => (

                    <button
                      key={color}
                      className={`color-circle ${
                        qrColor === color ? "selected" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setQrColor(color)}
                    />

                  ))}

                </div>

                <input
                  type="color"
                  value={qrColor}
                  onChange={(e) => setQrColor(e.target.value)}
                />

              </div>

            </div>


            <div className="color-section">

              <h3>QR Card Background</h3>

              <div className="background-options">

                {["Solid Color", "Gradient Card", "Transparent"].map((mode) => (

                  <button
                    key={mode}
                    className={bgMode === mode ? "active-mode" : ""}
                    onClick={() => setBgMode(mode)}
                  >
                    {mode}
                  </button>

                ))}

              </div>

              <div className="color-options">

                <div className="color-list">

                  {bgColors.map((color) => (

                    <button
                      key={color}
                      className={`color-circle ${
                        bgColor === color ? "selected" : ""
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setBgColor(color)}
                    />

                  ))}

                </div>

                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                />

              </div>

            </div>

          </>

        )}


        {/* SHAPES */}

        {activeTab === "Shapes" && (

          <div className="color-section">

            <h3>QR Shapes Settings</h3>

            <p>Customize QR dots and corner shapes.</p>

          </div>

        )}


        {/* LOGO */}

        {activeTab === "Logo" && (

          <div className="color-section">

            <h3>QR Logo Settings</h3>

            <p>Logo customization will appear here.</p>

          </div>

        )}


        {/* FRAMES */}

        {activeTab === "Frames" && (

          <div className="color-section">

            <h3>Choose Your Frame</h3>

            <p>Select a frame for your QR Code.</p>

            <div className="row g-2">

              {frames.map((frame, index) => (

                <div className="col-4 col-md-3" key={index}>

                  <div
                    className={`card p-2 h-100 ${
                      selectedFrame === index + 1
                        ? "border-primary border-3"
                        : ""
                    }`}
                    onClick={() => setSelectedFrame(index + 1)}
                    style={{ cursor: "pointer" }}
                  >

                    <img
                      src={frame}
                      className="img-fluid"
                      alt={`Frame ${index + 1}`}
                    />

                    <p className="text-center mb-0 mt-2">
                      Frame {index + 1}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default CustomizationPanel;
