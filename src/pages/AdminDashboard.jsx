import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();
    //added val
    

    const user = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    const handleLogout = () => {

        localStorage.removeItem("loggedInUser");

        navigate("/");
    };

    const cardHover = (e) => {

        e.currentTarget.style.transform =
            "translateY(-10px)";

        e.currentTarget.style.boxShadow =
            "0px 15px 30px rgba(0,0,0,0.15)";
    };

    const cardLeave = (e) => {

        e.currentTarget.style.transform =
            "translateY(0px)";

        e.currentTarget.style.boxShadow =
            "0px 8px 20px rgba(0,0,0,0.08)";
    };

    return (

        <div style={styles.container}>

            {/* NAVBAR */}

            <div style={styles.navbar}>

                <h2 style={styles.logo}>
                    API Quota Platform
                </h2>

                <div style={styles.navRight}>

                    <span style={styles.username}>
                        Welcome, {user.username}
                    </span>

                    <button
                        style={styles.logoutButton}
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* DASHBOARD CONTENT */}

            <div style={styles.content}>

                <h1 style={styles.heading}>
                    Admin Dashboard
                </h1>

                <p style={styles.subheading}>
                    Manage API packs, subscriptions and users
                </p>

                {/* CARDS */}

                <div style={styles.cardContainer}>

                    {/* CREATE PACK */}

                    <div
                        style={styles.card}

                        onMouseEnter={cardHover}

                        onMouseLeave={cardLeave}
                    >

                        <div style={styles.icon}>
                            📦
                        </div>

                        <h2>Create Pack</h2>

                        <p style={styles.cardText}>
                            Add new subscription packs
                            with pricing and API limits.
                        </p>

                        <button
                            style={styles.button}

                            onClick={() =>
                                navigate("/create-pack")
                            }
                        >
                            Create Now
                        </button>

                    </div>

                    {/* VIEW PACKS */}

                    <div
                        style={styles.card}

                        onMouseEnter={cardHover}

                        onMouseLeave={cardLeave}
                    >

                        <div style={styles.icon}>
                            📋
                        </div>

                        <h2>View Packs</h2>

                        <p style={styles.cardText}>
                            Manage all existing packs,
                            pricing and API quotas.
                        </p>

                        <button
                            style={styles.button}

                            onClick={() =>
                                navigate("/view-packs")
                            }
                        >
                            View Packs
                        </button>

                    </div>

                    {/* ANALYTICS */}

                    <div
                        style={styles.card}

                        onMouseEnter={cardHover}

                        onMouseLeave={cardLeave}
                    >

                        <div style={styles.icon}>
                            📊
                        </div>

                        <h2>Analytics</h2>

                        <p style={styles.cardText}>
                            View API usage reports,
                            active users and trends.
                        </p>

                        <button
                            style={styles.analyticsButton}
                        >
                            Coming Soon
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

const styles = {

    container: {
        minHeight: "100vh",
        background: "#f3f6fb",
        fontFamily: "Arial"
    },

    navbar: {
        height: "75px",
        background:
            "linear-gradient(to right, #0f172a, #1e293b)",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px",
        boxShadow:
            "0px 2px 10px rgba(0,0,0,0.2)"
    },

    logo: {
        margin: 0,
        fontSize: "30px",
        fontWeight: "bold"
    },

    navRight: {
        display: "flex",
        alignItems: "center",
        gap: "20px"
    },

    username: {
        fontWeight: "bold",
        fontSize: "16px"
    },

    logoutButton: {
        padding: "10px 18px",
        border: "none",
        borderRadius: "10px",
        background: "#ef4444",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
        transition: "0.3s"
    },

    content: {
        padding: "50px"
    },

    heading: {
        fontSize: "42px",
        marginBottom: "10px",
        color: "#111827"
    },

    subheading: {
        fontSize: "18px",
        color: "#6b7280",
        marginBottom: "50px"
    },

    cardContainer: {
        display: "flex",
        gap: "35px",
        flexWrap: "wrap"
    },

    card: {
        background: "white",
        width: "320px",
        padding: "35px",
        borderRadius: "20px",
        boxShadow:
            "0px 8px 20px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
        border: "1px solid #e5e7eb"
    },

    icon: {
        fontSize: "55px",
        marginBottom: "20px"
    },

    cardText: {
        color: "#6b7280",
        lineHeight: "1.6",
        marginTop: "15px"
    },

    button: {
        marginTop: "25px",
        padding: "12px 22px",
        border: "none",
        borderRadius: "10px",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px",
        transition: "0.3s"
    },

    analyticsButton: {
        marginTop: "25px",
        padding: "12px 22px",
        border: "none",
        borderRadius: "10px",
        background: "#9ca3af",
        color: "white",
        fontWeight: "bold",
        fontSize: "15px"
    }
};

export default AdminDashboard;