import { useState } from "react";
// import axios from "axios";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function LoginPage() {

    const [formData, setFormData] = useState({
        username: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        console.log(formData);

        try {

            const response = await api.post(

    "/auth/login",

    formData
);

         const user = response.data.data;

            console.log(user);
            console.log(user.role);
            console.log(typeof user.role);

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(user)
            );

            if(user.role.roleName === "ADMIN") {

                navigate("/admin-dashboard");

            } else {

                navigate("/user-dashboard");
            }

        } catch(error) {

            console.log(error);

            alert("Invalid Credentials");
        }
    };

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.title}>
                    API Quota Platform
                </h1>

                <p style={styles.subtitle}>
                    Login to continue
                </p>

                <form onSubmit={handleLogin}>

                    <div style={styles.inputGroup}>

                        <label>
                            Username
                        </label>

                        <input
                            type="text"
                            name="username"
                            placeholder="Enter username"
                            value={formData.username}
                            onChange={handleChange}
                            style={styles.input}
                        />

                    </div>

                    <div style={styles.inputGroup}>

                        <label>
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            value={formData.password}
                            onChange={handleChange}
                            style={styles.input}
                        />

                    </div>

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
}

const styles = {

    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
            "linear-gradient(to right, #141e30, #243b55)"
    },

    card: {
        background: "white",
        padding: "40px",
        borderRadius: "12px",
        width: "350px",
        boxShadow:
            "0px 8px 20px rgba(0,0,0,0.3)"
    },

    title: {
        marginBottom: "10px",
        textAlign: "center",
        color: "#243b55"
    },

    subtitle: {
        textAlign: "center",
        marginBottom: "30px",
        color: "gray"
    },

    inputGroup: {
        marginBottom: "20px",
        display: "flex",
        flexDirection: "column"
    },

    input: {
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        marginTop: "5px"
    },

    button: {
        width: "100%",
        padding: "12px",
        border: "none",
        borderRadius: "8px",
        background: "#243b55",
        color: "white",
        fontSize: "16px",
        cursor: "pointer"
    }
};

export default LoginPage;