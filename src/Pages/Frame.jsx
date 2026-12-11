
function Frame({ qrImage, frames, selectedFrame }) {

  return (

    <div className="frame-section mt-4">

      <h3>Frame Preview</h3>

      <div className="d-flex justify-content-center">

        <div
          className="position-relative"
          style={{
            width: "100%",
            maxWidth: "400px"
          }}
        >

          <img
            src={frames[selectedFrame - 1]}
            className="img-fluid w-100"
            alt="Selected Frame"
          />

          {qrImage && (

            <img
              src={qrImage}
              className="position-absolute"
              alt="QR Code"
              style={{
                width: "35%",
                height: "auto",
                left: "32.5%",
                top: "35%"
              }}
            />

          )}

        </div>

      </div>

    </div>

  );
}

export default Frame;
