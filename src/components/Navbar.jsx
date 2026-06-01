import { Link, useNavigate } from "react-router-dom";
import authService
from "../services/authService";
// import { useEffect } from "react";
import { useEffect, useState } from "react";



function Navbar() {

    const navigate = useNavigate();
    useEffect(() => {

    const user = localStorage.getItem(
        "loggedInUser"
    );

    if(!user) {

        navigate("/");
    }

}, []);

    const user = JSON.parse(

        localStorage.getItem(
            "loggedInUser"
        )
    );

   const handleLogout = async () => {

    try {

        await authService.logout();

    } catch(error) {

        console.log(error);
    }

    localStorage.removeItem(
        "loggedInUser"
    );

    navigate("/");
};

    return (

        <div style={styles.navbar}>

            {/* LEFT */}

            <div style={styles.left}>

                <h2 style={styles.logo}>
                    API Quota Platform
                </h2>

            </div>

            {/* RIGHT */}

            <div style={styles.right}>

                {

                    user?.role?.roleName
                    ===
                    "ADMIN"
                    &&

                    <>
                        <Link
                            to="/admin-dashboard"
                            style={styles.link}
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/view-packs"
                            style={styles.link}
                        >
                            View Packs
                        </Link>

                        <Link
                            to="/create-pack"
                            style={styles.link}
                        >
                            Create Pack
                        </Link>
                    </>
                }

                {

                    user?.role?.roleName
                    ===
                    "USER"
                    &&

                    <>
                        <Link
                            to="/user-dashboard"
                            style={styles.link}
                        >
                            Dashboard
                        </Link>
                    </>
                }

                <button
                    onClick={handleLogout}
                    style={styles.logoutButton}
                >
                    Logout
                </button>

            </div>

        </div>
    );
}

const styles = {

    navbar: {

        width: "100%",

        height: "80px",

        background: "#111827",

        display: "flex",

        justifyContent: "space-between",

        alignItems: "center",

        padding: "0 40px",

        boxSizing: "border-box",

        position: "sticky",

        top: 0,

        zIndex: 1000
    },

    left: {

        display: "flex",

        alignItems: "center"
    },

    logo: {

        color: "white",

        fontSize: "28px",

        fontWeight: "bold"
    },

    right: {

        display: "flex",

        alignItems: "center",

        gap: "25px"
    },

    link: {

        color: "white",

        textDecoration: "none",

        fontWeight: "500",

        fontSize: "16px"
    },

    logoutButton: {

        padding: "10px 18px",

        border: "none",

        borderRadius: "10px",

        background: "#ef4444",

        color: "white",

        cursor: "pointer",

        fontWeight: "bold"
    }
};

export default Navbar;