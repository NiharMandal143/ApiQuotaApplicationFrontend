import { useState, useEffect } from "react";
import {

    // Link,

    useNavigate

} from "react-router-dom";

// import authService
// from "../services/authService";
import Navbar from "../components/Navbar";

import packService from "../services/packService";
function CreatePack() {

    const navigate = useNavigate();

    useEffect(() => {

    const user = localStorage.getItem(
        "loggedInUser"
    );

    if(!user) {

        navigate("/");
    }

}, []);
    

    const [packData, setPackData] = useState({

        packName: "",
        price: "",
        apiLimit: ""

    });

    const handleChange = (e) => {

        setPackData({

            ...packData,

            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await packService.createPack(
    packData
);

            alert("Pack Created Successfully");

            navigate("/view-packs");

        } catch(error) {

            console.log(error);

            alert("Error Creating Pack");
        }
    };

    return (
         <>
    
        <Navbar />

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.title}>
                    Create New Pack
                </h1>

                <p style={styles.subtitle}>
                    Add subscription plans with API limits
                </p>

                <form onSubmit={handleSubmit}>

                    <div style={styles.inputGroup}>

                        <label>
                            Pack Name
                        </label>

                        <input
                            type="text"
                            name="packName"
                            placeholder="Enter pack name"
                            value={packData.packName}
                            onChange={handleChange}
                            style={styles.input}
                        />

                    </div>

                    <div style={styles.inputGroup}>

                        <label>
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            placeholder="Enter price"
                            value={packData.price}
                            onChange={handleChange}
                            style={styles.input}
                        />

                    </div>

                    <div style={styles.inputGroup}>

                        <label>
                            API Limit
                        </label>

                        <input
                            type="number"
                            name="apiLimit"
                            placeholder="Enter API limit"
                            value={packData.apiLimit}
                            onChange={handleChange}
                            style={styles.input}
                        />

                    </div>

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Create Pack
                    </button>

                </form>

            </div>

        </div>
        </>
    );
}

const styles = {

    container: {
        minHeight: "100vh",
        background:
            "linear-gradient(to right, #eef2ff, #f8fafc)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial"
    },

    card: {
        width: "450px",
        background: "white",
        padding: "40px",
        borderRadius: "20px",
        boxShadow:
            "0px 10px 25px rgba(0,0,0,0.08)"
    },

    title: {
        marginBottom: "10px",
        color: "#111827"
    },

    subtitle: {
        color: "#6b7280",
        marginBottom: "30px"
    },

    inputGroup: {
        display: "flex",
        flexDirection: "column",
        marginBottom: "22px"
    },

    input: {
        marginTop: "8px",
        padding: "14px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        fontSize: "15px"
    },

    button: {
        width: "100%",
        padding: "14px",
        border: "none",
        borderRadius: "12px",
        background: "#2563eb",
        color: "white",
        fontWeight: "bold",
        fontSize: "16px",
        cursor: "pointer",
        marginTop: "10px"
    }
};

export default CreatePack;