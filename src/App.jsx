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

        <h1>Link to QR Code</h1>

    );

};

export default App;