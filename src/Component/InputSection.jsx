
import "./InputSection.css";

function InputSection({ link, setLink }) {

  return (

    <div className="input-card">

      <div className="section-heading">
        <h3>
          <span>1</span>
          Enter Link or Destination Content
        </h3>

        <small>{link.length} chars</small>
      </div>

      <div className="input-box">

        <span className="link-icon">↗</span>

        <input
          type="text"
          placeholder="Enter your link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        <button onClick={() => setLink("")}>
          ×
        </button>

      </div>

      <div className="quick-fill">

        <span>Quick fill:</span>

        <button onClick={() => setLink("https://google.com")}>
          ◎ Website
        </button>

        <button onClick={() => setLink("upi://pay?pa=example@upi")}>
          ₹ UPI Pay
        </button>

        <button onClick={() => setLink("https://instagram.com")}>
          Instagram
        </button>

        <button onClick={() => setLink("WIFI:T:WPA;S:MyWiFi;P:12345678;;")}>
          ᯤ Wi-Fi
        </button>

      </div>

    </div>

  );
}

export default InputSection;

