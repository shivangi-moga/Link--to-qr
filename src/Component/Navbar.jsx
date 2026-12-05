
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPalette } from "@fortawesome/free-solid-svg-icons";
import "./Navbar.css";

function Navbar({ theme, setTheme }){


    return (
        <div>

            <nav>

                <div className="logo">

                    <img src="/Logo.png" alt="QR Studio Logo" />

                    <h1>QR Code Generator</h1>

                    <p>
                        Create. Customize. Connect.
                        Generate stylish QR codes instantly and share your links with just one scan.
                    </p>

                </div>

                <div className="theme-box">

                    <div className="theme-label">
                        <FontAwesomeIcon icon={faPalette} />
                        Theme:
                    </div>


                    {["Aurora", "Midnight", "Lavender"].map((item) => (

                            <button
                               key={item}
                                className={`theme-btn ${theme === item ? "active" : ""}`}
                                  onClick={() => setTheme(item)}
                             >
                               {item === "Aurora" && "🔵"}
                               {item === "Midnight" && "⚫"}
                               {item === "Lavender" && "🟣"}

                               {item}

                            </button>

                             ))}

                                 <button
                                      className="reset-btn"
                                        onClick={() => setTheme("Aurora")}
                                                  title="Reset Theme"
                                >
                                          ↶
                                        </button>

                </div>

            </nav>

        </div>
    );
}

export default Navbar;
