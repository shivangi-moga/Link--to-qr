
import QRCode from "qrcode";

function QRPreview({
  link,
  qrImage,
  qrColor,
  bgColor,
  frames,
  selectedFrame
}) {

  // Load Image
  const loadImage = (src) => {

    return new Promise((resolve, reject) => {

      const img = new Image();

      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;

    });

  };


  // Download QR with Frame
  const downloadPNG = async () => {

    if (!qrImage || !frames?.[selectedFrame - 1]) {
      alert("Please generate QR Code first");
      return;
    }

    try {

      const frame = await loadImage(
        frames[selectedFrame - 1]
      );

      const qr = await loadImage(qrImage);

      const canvas = document.createElement("canvas");

      canvas.width = 800;

      canvas.height =
        800 * (frame.naturalHeight / frame.naturalWidth);

      const ctx = canvas.getContext("2d");

      const qrSize = canvas.width * 0.35;

      ctx.drawImage(
        frame,
        0,
        0,
        canvas.width,
        canvas.height
      );

      ctx.drawImage(
        qr,
        canvas.width * 0.325,
        canvas.height * 0.35,
        qrSize,
        qrSize
      );

      const a = document.createElement("a");

      a.download = "QR-Code-With-Frame.png";

      a.href = canvas.toDataURL("image/png");

      a.click();

    } catch (error) {

      console.log("Frame Download Error:", error);
      alert("Unable to download QR Code");

    }

  };


  // Download SVG
  const downloadSVG = async () => {

    try {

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

    } catch (error) {

      console.log("SVG Error:", error);

    }

  };


  return (

    <div className="preview-card">

      {/* HEADER */}

      <div className="preview-header">

        <h3>LIVE QR PREVIEW</h3>

        <span className="ready-badge">
          ✓ Ready
        </span>

      </div>


      {/* SINGLE QR WITH FRAME */}

      <div className="preview-area">

        <div
          className="framed-preview"
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "400px",
            margin: "auto"
          }}
        >

          {qrImage && frames?.[selectedFrame - 1] && (

            <>

              {/* SELECTED FRAME */}

              <img
                src={frames[selectedFrame - 1]}
                alt="Selected QR Frame"
                style={{
                  width: "100%",
                  display: "block"
                }}
              />

              {/* QR CODE */}

              <img
                src={qrImage}
                alt="QR Code"
                style={{
                  position: "absolute",
                  width: "35%",
                  height: "auto",
                  left: "32.5%",
                  top: "35%"
                }}
              />

            </>

          )}

        </div>

        <p className="qr-link">
          {link}
        </p>

      </div>


      {/* DOWNLOAD BUTTONS */}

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
          disabled={!qrImage}
        >
          Download SVG
        </button>

      </div>

    </div>

  );

}

export default QRPreview;
