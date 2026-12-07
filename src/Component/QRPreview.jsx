import "./QRPreview.css";

import QRCode from "qrcode";

function QRPreview({ link, qrImage, qrColor, bgColor }) {

  const downloadPNG = () => {

    if (!qrImage) return;

    const a = document.createElement("a");
    a.href = qrImage;
    a.download = "QR-Code.png";
    a.click();

  };

  const downloadSVG = async () => {

    if (!link.trim()) return;

    const svg = await QRCode.toString(link, {
      type: "svg",
      width: 300,
      margin: 2,
      color: {
        dark: qrColor,
        light: bgColor
      }
    });

    const blob = new Blob([svg], {
      type: "image/svg+xml"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "QR-Code.svg";
    a.click();

    URL.revokeObjectURL(url);

  };

  return (

    <div className="preview-card">

      <div className="preview-header">

        <h3>LIVE QR PREVIEW</h3>

        <span className="ready-badge">✓ Ready</span>

      </div>

      <div className="preview-area">

        {qrImage ? (

          <div className="qr-image-box">
            <img src={qrImage} alt="Generated QR Code" />
          </div>

        ) : (

          <p>Enter a link to generate QR Code</p>

        )}

        {qrImage && (
          <p className="qr-link">{link}</p>
        )}

      </div>

      <div className="download-section">

        <button
          className="png-button"
          onClick={downloadPNG}
          disabled={!qrImage}
        >
          Download PNG
        </button>

        <button
          className="svg-button"
          onClick={downloadSVG}
          disabled={!link.trim()}
        >
          Download SVG
        </button>

      </div>

    </div>

  );
}

export default QRPreview;
