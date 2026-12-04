import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPalette } from "@fortawesome/free-solid-svg-icons";
import "./Navbar.css";

function Navbar(){

    const [theam,setTheam] = useState("light");

    return(

            <div>

                <nav>

  
                 <div className="logo">

                    <img src="/Logo.png" alt="QR Studio Logo" />

                           <h1> QR Code Generator </h1>

                             <p> Create. Customize. Connect.
                                    Generate stylish QR codes instantly and share your links with just one scan.   
                             </p>
               
                 </div>


                        <div className="theam-box">
                             <FontAwesomeIcon icon={faPalette} />
                               Theme:
                        </div>

                        {["Aurora", "Midnight", " Lavender"].map((item) => (


                            <button key={item}
                                className={`theam-btn ${theam === item ? "active" : ""}`}
                                onClick={() => setTheam(item)}
                            >

                                {item === "Aurora" && "Aurora"}
                                {item === "Midnight" && "Midnight"}
                                {item === "Lavender" && "Lavender"}
                                {item}

                            </button>
                            
                        )
                    
                        ) } 


                    <button
                        className="reset-btn"
                        onClick={() => setTheme("Aurora")}
                        title="Reset Theme"
                    >
                        ↶
                    </button>


                </nav>

            </div>

    );

};

export default Navbar;