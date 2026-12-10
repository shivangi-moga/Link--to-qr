
import { useState } from "react";
import "./customizationPanel.css";
import Frame from "../Pages/Frame";

function CustomizationPanel({
  qrColor,
  setQrColor,
  bgColor,
  setBgColor,
  bgMode,
  setBgMode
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
          className={activeTab === "Export & FX" ? "active-tab" : ""}
          onClick={() => setActiveTab("Export & FX")}
        >
          Frames
        </button>

      </div>

      <div className="custom-content">

        {activeTab === "Colors & BG" && (

          <>
            <div className="color-section">

              <h3>QR Dots Color & Gradient</h3>

              <div className="color-options">

                <div className="color-list">

                  {qrColors.map((color) => (

                    <button
                      key={color}
                      className={`color-circle ${qrColor === color ? "selected" : ""}`}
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
                      className={`color-circle ${bgColor === color ? "selected" : ""}`}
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

        {activeTab === "Shapes" && (
          <div className="color-section">
            <h3>QR Shapes Settings</h3>
            <p>Customize QR dots and corner shapes.</p>
          </div>
        )}

        {activeTab === "Logo" && (
          <div className="color-section">
            <h3>QR Logo Settings</h3>
            <p>Logo customization will appear here.</p>
          </div>
        )}

        {activeTab === "Frames" && (
          <div className="color-section">
            <h3>Export & Effects</h3>
            <p>Export and effects settings will appear here.</p>
          </div>
        )}

      </div>

    </div>

  );
}

export default CustomizationPanel;
