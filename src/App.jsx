
import { useEffect, useState } from "react";
import QRCode from "qrcode";

import Navbar from "./Component/Navbar";
import InputSection from "./Component/InputSection";
import CustomizationPanel from "./Component/CustomizationPanel";
import QRPreview from "./Component/QRPreview";

import "./App.css";

function App() {

  const [link, setLink] = useState("https://qrstudio.design");
  const [qrColor, setQrColor] = useState("#0F172A");
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [bgMode, setBgMode] = useState("Solid Color");
  const [qrImage, setQrImage] = useState("");
  const [theme, setTheme] = useState("Dark");

  const [selectedFrame, setSelectedFrame] = useState(1);

  const frames = [
    "/frame1.jpg",
    "/frame2.jpg",
    "/frame3.jpg",
    "/frame4.jpg",
    "/frame5.png",
    "/frame6.png"
  ];

  useEffect(() => {

    const generateQR = async () => {

      if (!link.trim()) {
        setQrImage("");
        return;
      }

      try {

        const image = await QRCode.toDataURL(link, {
          width: 300,
          margin: 2,
          color: {
            dark: qrColor,
            light: bgMode === "Transparent"
              ? "#FFFFFF00"
              : bgColor
          }
        });

        setQrImage(image);

      } catch (error) {
        console.log("QR Error:", error);
      }

    };

    generateQR();

  }, [link, qrColor, bgColor, bgMode]);

  return (

    <div className={`app-container ${theme.toLowerCase()}`}>

      <Navbar
        theme={theme}
        setTheme={setTheme}
      />

      <main className="main-layout">

        <div className="left-section">

          <InputSection
            link={link}
            setLink={setLink}
          />

          <CustomizationPanel
            qrColor={qrColor}
            setQrColor={setQrColor}
            bgColor={bgColor}
            setBgColor={setBgColor}
            bgMode={bgMode}
            setBgMode={setBgMode}
            frames={frames}
            selectedFrame={selectedFrame}
            setSelectedFrame={setSelectedFrame}
          />

        </div>

        <div className="right-section">

          <QRPreview
            link={link}
            qrImage={qrImage}
            qrColor={qrColor}
            bgColor={bgColor}
            frames={frames}
            selectedFrame={selectedFrame}
          />

        </div>

      </main>

    </div>
  );
}

export default App;
