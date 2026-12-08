
import "./Navbar.css";

const themes = ["Dark" , "Light"];

function Navbar({ theme, setTheme }) {

   

    return (
        <header className="navbar">

            <div className="nav-left">

                <div className="nav-logo">
                    <img src="/Logo.png" alt="QR Studio Logo" />
                </div>

                <div className="nav-brand">

                    <div className="brand-title">
                        <h2>QR Studio Pro</h2>
                        <span className="live-badge">
                            <span className="live-dot"></span>
                            LIVE STUDIO
                        </span>
                    </div>

                    <p>
                        Custom Center Logos, Rich Backgrounds & High-Res QR Generator
                    </p>

                </div>

            </div>

            <div className="nav-right">

                <div className="canvas-label">
                      Themes:
                </div>

                <div className="theme-options">

                    {themes.map((item) => (

                        <button
                        
                            key={item}
                            className={`theme-btn ${theme === item ? "active" : ""}`}
                            onClick={() => setTheme(item)}
                        >

                            <span className={`theme-dot ${item.toLowerCase()}`}></span>

                            {item}

                        </button>

                    ))}

                </div>

                <button
                    className="reset-btn"
                    onClick={() => setTheme("Aurora")}
                    title="Reset Theme"
                >
                    ↶
                </button>

            </div>

        </header>
    );
}

export default Navbar;
