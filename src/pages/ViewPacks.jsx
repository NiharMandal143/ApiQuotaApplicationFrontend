// // eslint-disable-next-line react-hooks/set-state-in-effect
// import { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function ViewPacks() {

//     const [packs, setPacks] = useState([]);

//     const navigate = useNavigate();

//     /*
//     =====================================================
//                     FETCH ALL PACKS
//     =====================================================
//     */
//     const fetchPacks = useCallback(async () => {

//         try {

//             const response = await axios.get(
//                 "http://localhost:8080/api/packs"
//             );
//             console.log(response.data);

//             setPacks(response.data.data);

//         } catch (error) {

//             console.log(error);

//             alert("Failed to fetch packs");
//         }

//     }, []);

//     /*
//     =====================================================
//                     LOAD DATA ON PAGE LOAD
//     =====================================================
//     */
//    // eslint-disable-next-line react-hooks/set-state-in-effect
//     useEffect(() => {

//         fetchPacks();

//     }, [fetchPacks]);

//     /*
//     =====================================================
//                     DELETE PACK
//     =====================================================
//     */
//     const deletePack = async (id) => {

//         const confirmDelete = window.confirm(
//             "Are you sure you want to delete this pack?"
//         );

//         if (!confirmDelete) {

//             return;
//         }

//         try {

//             await axios.delete(
//                 `http://localhost:8080/api/packs/${id}`
//             );

//             alert("Pack deleted successfully");

//             fetchPacks();

//         } catch (error) {

//             console.log(error);
//             console.log(error.response);
//             console.log(error.response.data.message);
//             console.log(error.message);


//             alert("Delete failed : " + error.response.data.message);
//         }
//     };

//     /*
//     =====================================================
//                     EDIT PACK
//     =====================================================
//     */
//     const editPack = (id) => {

//         navigate(`/edit-pack/${id}`);
//     };

//     return (

//         <div style={styles.container}>

//             <h1 style={styles.heading}>
//                 Available Packs
//             </h1>

//             <p style={styles.subheading}>
//                 Manage API subscription plans
//             </p>

//             <div style={styles.tableContainer}>

//                 <table style={styles.table}>

//                     <thead>

//                         <tr>

//                             <th style={styles.th}>ID</th>

//                             <th style={styles.th}>Pack Name</th>

//                             <th style={styles.th}>Price</th>

//                             <th style={styles.th}>API Limit</th>

//                             <th style={styles.th}>Status</th>

//                             <th style={styles.th}>Actions</th>

//                         </tr>

//                     </thead>

//                     <tbody>

//                         {

//                             packs.length > 0 ? (

//                                 packs.map((pack) => (

//                                     <tr key={pack.id} style={styles.tr}>

//                                         <td style={styles.td}>
//                                             {pack.id}
//                                         </td>

//                                         <td style={styles.td}>
//                                             {pack.packName}
//                                         </td>

//                                         <td style={styles.td}>
//                                             ₹ {pack.price}
//                                         </td>

//                                         <td style={styles.td}>
//                                             {pack.apiLimit}
//                                         </td>

//                                         <td style={styles.td}>

//                                             <span style={styles.activeBadge}>
//                                                 Active
//                                             </span>

//                                         </td>

//                                         <td style={styles.td}>

//                                             <button
//                                                 style={styles.editButton}
//                                                 onClick={() => editPack(pack.id)}
//                                             >
//                                                 Edit
//                                             </button>

//                                             <button
//                                                 style={styles.deleteButton}
//                                                 onClick={() => deletePack(pack.id)}
//                                             >
//                                                 Delete
//                                             </button>

//                                         </td>

//                                     </tr>
//                                 ))

//                             ) : (

//                                 <tr>

//                                     <td
//                                         colSpan="6"
//                                         style={styles.emptyMessage}
//                                     >
//                                         No packs available
//                                     </td>

//                                 </tr>
//                             )
//                         }

//                     </tbody>

//                 </table>

//             </div>

//         </div>
//     );
// }

// const styles = {

//     container: {
//         minHeight: "100vh",
//         background: "#f3f6fb",
//         padding: "40px",
//         fontFamily: "Arial"
//     },

//     heading: {
//         fontSize: "38px",
//         color: "#111827",
//         marginBottom: "10px"
//     },

//     subheading: {
//         color: "#6b7280",
//         marginBottom: "35px"
//     },

//     tableContainer: {
//         background: "white",
//         borderRadius: "18px",
//         padding: "20px",
//         boxShadow:
//             "0px 8px 20px rgba(0,0,0,0.08)",
//         overflowX: "auto"
//     },

//     table: {
//         width: "100%",
//         borderCollapse: "collapse"
//     },

//     th: {
//         textAlign: "left",
//         padding: "16px",
//         background: "#f9fafb",
//         color: "#374151",
//         borderBottom: "1px solid #e5e7eb"
//     },

//     td: {
//         padding: "16px",
//         borderBottom: "1px solid #e5e7eb"
//     },

//     tr: {
//         transition: "0.2s"
//     },

//     activeBadge: {
//         background: "#dcfce7",
//         color: "#166534",
//         padding: "6px 12px",
//         borderRadius: "20px",
//         fontSize: "13px",
//         fontWeight: "bold"
//     },

//     editButton: {
//         padding: "8px 14px",
//         border: "none",
//         borderRadius: "8px",
//         background: "#2563eb",
//         color: "white",
//         marginRight: "10px",
//         cursor: "pointer"
//     },

//     deleteButton: {
//         padding: "8px 14px",
//         border: "none",
//         borderRadius: "8px",
//         background: "#ef4444",
//         color: "white",
//         cursor: "pointer"
//     },

//     emptyMessage: {
//         textAlign: "center",
//         padding: "25px",
//         color: "#6b7280",
//         fontWeight: "bold"
//     }
// };

// export default ViewPacks;
// eslint-disable-next-line react-hooks/set-state-in-effect

import { useEffect, useState, useCallback } from "react";

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import packService from "../services/packService";

function ViewPacks() {

    const [packs, setPacks] = useState([]);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    /*
    =====================================================
                    FETCH ALL PACKS
    =====================================================
    */

    const fetchPacks = useCallback(async () => {

        try {

            setLoading(true);

            const response =
                await packService.getAllPacks();

            console.log(response);

            setPacks(response.data);

        } catch (error) {

            console.log(error);

            alert("Failed to fetch packs");

        } finally {

            setLoading(false);
        }

    }, []);

    /*
    =====================================================
                    LOAD DATA ON PAGE LOAD
    =====================================================
    */

    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => {

        fetchPacks();

    }, [fetchPacks]);

    /*
    =====================================================
                    DELETE PACK
    =====================================================
    */

    const deletePack = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this pack?"
        );

        if (!confirmDelete) {

            return;
        }

        try {

            await packService.deletePack(id);

            alert("Pack deleted successfully");

            fetchPacks();

        } catch (error) {

            console.log(error);

            alert("Delete failed");
        }
    };

    /*
    =====================================================
                    EDIT PACK
    =====================================================
    */

    const editPack = (id) => {

        navigate(`/edit-pack/${id}`);
    };

    /*
    =====================================================
                    CREATE NEW PACK
    =====================================================
    */

    const createPack = () => {

        navigate("/create-pack");
    };

    return (

         <>
    
        <Navbar />
        <div style={styles.container}>

            {/* HEADER */}

            <div style={styles.header}>

                <div>

                    <h1 style={styles.heading}>
                        API Subscription Packs
                    </h1>

                    <p style={styles.subheading}>
                        Manage and monitor API subscription plans
                    </p>

                </div>

                <button
                    style={styles.createButton}
                    onClick={createPack}
                >
                    + Create Pack
                </button>

            </div>

            {/* LOADING */}

            {

                loading ? (

                    <div style={styles.loadingContainer}>

                        <h2>
                            Loading packs...
                        </h2>

                    </div>

                ) : (

                    <div style={styles.grid}>

                        {

                            packs.length > 0 ? (

                                packs.map((pack) => (

                                    <div
                                        key={pack.id}
                                        style={styles.card}
                                    >

                                        {/* TOP */}

                                        <div style={styles.cardTop}>

                                            <div>

                                                <h2 style={styles.packName}>
                                                    {pack.packName}
                                                </h2>

                                                <p style={styles.planText}>
                                                    API Subscription Plan
                                                </p>

                                            </div>

                                            <span style={styles.activeBadge}>
                                                ACTIVE
                                            </span>

                                        </div>

                                        {/* PRICE */}

                                        <div style={styles.priceContainer}>

                                            <h1 style={styles.price}>
                                                ₹ {pack.price}
                                            </h1>

                                            <p style={styles.perMonth}>
                                                / month
                                            </p>

                                        </div>

                                        {/* API LIMIT */}

                                        <div style={styles.limitContainer}>

                                            <p style={styles.limitLabel}>
                                                API Limit
                                            </p>

                                            <h3 style={styles.limitValue}>
                                                {pack.apiLimit.toLocaleString()}
                                            </h3>

                                        </div>

                                        {/* FEATURES */}

                                        <div style={styles.featuresContainer}>

                                            <p style={styles.feature}>
                                                ✔ Secure API Access
                                            </p>

                                            <p style={styles.feature}>
                                                ✔ Usage Analytics
                                            </p>

                                            <p style={styles.feature}>
                                                ✔ Subscription Management
                                            </p>

                                            <p style={styles.feature}>
                                                ✔ 24/7 Access
                                            </p>

                                        </div>

                                        {/* ACTIONS */}

                                        <div style={styles.buttonContainer}>

                                            <button
                                                style={styles.editButton}
                                                onClick={() =>
                                                    editPack(pack.id)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                style={styles.deleteButton}
                                                onClick={() =>
                                                    deletePack(pack.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                ))

                            ) : (

                                <div style={styles.emptyContainer}>

                                    <h2>
                                        No Packs Available
                                    </h2>

                                    <p>
                                        Create your first API subscription plan
                                    </p>

                                </div>
                            )
                        }

                    </div>
                )
            }

        </div>
        </>
    );
}

const styles = {

    container: {
        minHeight: "100vh",
        background: "#f3f6fb",
        padding: "40px",
        fontFamily: "Arial"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "40px",
        flexWrap: "wrap",
        gap: "20px"
    },

    heading: {
        fontSize: "42px",
        color: "#111827",
        marginBottom: "10px",
        fontWeight: "bold"
    },

    subheading: {
        color: "#6b7280",
        fontSize: "17px"
    },

    createButton: {
        background: "#2563eb",
        color: "white",
        border: "none",
        padding: "14px 24px",
        borderRadius: "12px",
        fontSize: "15px",
        fontWeight: "bold",
        cursor: "pointer",
        boxShadow:
            "0px 8px 20px rgba(37,99,235,0.25)"
    },

    loadingContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "400px"
    },

    grid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "30px"
    },

    card: {
        background: "white",
        borderRadius: "24px",
        padding: "30px",
        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.08)",
        transition: "0.3s",
        border: "1px solid #e5e7eb"
    },

    cardTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
    },

    packName: {
        fontSize: "28px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "6px"
    },

    planText: {
        color: "#6b7280"
    },

    activeBadge: {
        background: "#dcfce7",
        color: "#166534",
        padding: "8px 14px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold"
    },

    priceContainer: {
        marginBottom: "30px"
    },

    price: {
        fontSize: "52px",
        color: "#2563eb",
        fontWeight: "bold"
    },

    perMonth: {
        color: "#6b7280",
        marginTop: "5px"
    },

    limitContainer: {
        background: "#f9fafb",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "30px"
    },

    limitLabel: {
        color: "#6b7280",
        marginBottom: "10px"
    },

    limitValue: {
        fontSize: "28px",
        fontWeight: "bold",
        color: "#111827"
    },

    featuresContainer: {
        marginBottom: "35px"
    },

    feature: {
        marginBottom: "14px",
        color: "#374151",
        fontSize: "15px"
    },

    buttonContainer: {
        display: "flex",
        gap: "15px"
    },

    editButton: {
        flex: 1,
        padding: "14px",
        border: "none",
        borderRadius: "12px",
        background: "#2563eb",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer"
    },

    deleteButton: {
        flex: 1,
        padding: "14px",
        border: "none",
        borderRadius: "12px",
        background: "#ef4444",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer"
    },

    emptyContainer: {
        background: "white",
        padding: "60px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.08)"
    }
};

export default ViewPacks;