import { useState } from "react";
import QRcode from "qrcode";
import "./App.css";
import Navbar from "./Component/Navbar";


function App() {

    const [link, setLink] = useState("");
    const [qr, setQr] = useState("");
    const [theme, setTheme] = useState("Aurora");



function generateqrcode(){

        if(link.trim() === ""){
            alert("Please enter a valid Link");
            return;

        }

        QRcode.toDataURL(link).then((image) => {

            setQr(image);
        });

    }
 
    return(

    <div className={`app ${theme.toLowerCase()}`}>

        <Navbar theme={theme} setTheme={setTheme} />

        <div className="container">

            <div className="card">

                <div className="left">

                    <h1>Link To QRCode</h1>

                    <p>
                        Generate, customize, and download your QR codes with just one click.
                    </p>

                    <input
                        type="text"
                        placeholder="Enter your website link"
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                    />

                    <button onClick={generateqrcode}>
                        Generate QR code
                    </button>

                </div>

                <div className="right">

                    <div className="qr-box">

                        {qr && (
                            <div>
                                <img src={qr} alt="QR Code" />

                                <a href={qr} download="MyQRCode.png">
                                    <button>Download QR Code</button>
                                </a>
                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>

    </div>
);


};

export default App;   