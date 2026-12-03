import { useState } from "react";
import QRcode from "qrcode";
import "./app.css";

function App() {

    const [link, setLink] = useState("");
    const [qr, setQr] = useState("");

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

        <div>

            <h1> Link To QRCode </h1>

            <input
                type="text"
                placeholder="Enter your website link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
            />

            <button onClick={generateqrcode}> Generate QR code   </button>

            {qr && (

                <div>
                    <img src={qr} alt="QR Code"/>
                </div>
            )}

        </div>
    );

};

export default App;