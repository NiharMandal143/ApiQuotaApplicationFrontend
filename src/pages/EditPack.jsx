import { useEffect, useState } from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import packService
from "../services/packService";

function EditPack() {

    /*
    =========================================
                ROUTER
    =========================================
    */

    const navigate = useNavigate();

    const { id } = useParams();

    /*
    =========================================
                STATES
    =========================================
    */

    const [loading, setLoading] =
        useState(true);

    const [formData, setFormData] =
        useState({

            packName: "",

            price: "",

            apiLimit: ""
        });

    /*
    =========================================
            FETCH PACK DETAILS
    =========================================
    */

    useEffect(() => {

        fetchPack();

    }, []);

    const fetchPack = async () => {

        try {

            const response =

                await packService
                    .getPackById(id);

            console.log(response);

            const pack =
                response.data;

            setFormData({

                packName:
                    pack.packName,

                price:
                    pack.price,

                apiLimit:
                    pack.apiLimit
            });

        } catch(error) {

            console.log(error);

            alert(
                "Failed to load pack"
            );

        } finally {

            setLoading(false);
        }
    };

    /*
    =========================================
            HANDLE INPUT CHANGE
    =========================================
    */

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value
        });
    };

    /*
    =========================================
                UPDATE PACK
    =========================================
    */

    const handleSubmit = async (e) => {

        e.preventDefault();

        /*
        =====================================
                VALIDATIONS
        =====================================
        */

        if(

            formData.price <= 0

        ) {

            alert(
                "Price must be greater than 0"
            );

            return;
        }

        try {

            const updatedPack = {

                /*
                =================================
                ONLY PRICE EDITABLE
                =================================
                */

                price:
                    Number(formData.price)
            };

            await packService.updatePack(

                id,

                updatedPack
            );

            alert(
                "Pack updated successfully"
            );

            navigate("/view-packs");

        } catch(error) {

            console.log(error);

            alert(
                "Update failed"
            );
        }
    };

    /*
    =========================================
                LOADING
    =========================================
    */

    if(loading) {

        return (

            <div style={styles.loadingContainer}>

                <h2>
                    Loading Pack...
                </h2>

            </div>
        );
    }

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.heading}>
                    Edit Pack
                </h1>

                <p style={styles.subheading}>
                    Update pricing details
                </p>

                <form onSubmit={handleSubmit}>

                    {/* PACK NAME */}

                    <div style={styles.inputGroup}>

                        <label style={styles.label}>
                            Pack Name
                        </label>

                        <input
                            type="text"
                            value={formData.packName}
                            readOnly
                            style={
                                styles.readonlyInput
                            }
                        />

                    </div>

                    {/* API LIMIT */}

                    <div style={styles.inputGroup}>

                        <label style={styles.label}>
                            API Limit
                        </label>

                        <input
                            type="number"
                            value={formData.apiLimit}
                            readOnly
                            style={
                                styles.readonlyInput
                            }
                        />

                    </div>

                    {/* PRICE */}

                    <div style={styles.inputGroup}>

                        <label style={styles.label}>
                            Price
                        </label>

                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="Enter price"
                            style={styles.input}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Update Pack
                    </button>

                </form>

            </div>

        </div>
    );
}

const styles = {

    container: {

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center",

        background: "#f1f5f9",

        padding: "20px"
    },

    loadingContainer: {

        minHeight: "100vh",

        display: "flex",

        justifyContent: "center",

        alignItems: "center"
    },

    card: {

        width: "100%",

        maxWidth: "500px",

        background: "white",

        padding: "40px",

        borderRadius: "24px",

        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.08)"
    },

    heading: {

        fontSize: "40px",

        fontWeight: "bold",

        color: "#111827",

        marginBottom: "10px"
    },

    subheading: {

        color: "#64748b",

        marginBottom: "35px"
    },

    inputGroup: {

        marginBottom: "25px"
    },

    label: {

        display: "block",

        marginBottom: "10px",

        fontWeight: "600",

        color: "#374151"
    },

    input: {

        width: "100%",

        padding: "16px",

        borderRadius: "14px",

        border: "1px solid #d1d5db",

        fontSize: "16px",

        outline: "none"
    },

    readonlyInput: {

        width: "100%",

        padding: "16px",

        borderRadius: "14px",

        border: "1px solid #d1d5db",

        fontSize: "16px",

        background: "#e5e7eb",

        color: "#6b7280",

        cursor: "not-allowed"
    },

    button: {

        width: "100%",

        padding: "16px",

        border: "none",

        borderRadius: "14px",

        background: "#2563eb",

        color: "white",

        fontWeight: "bold",

        fontSize: "16px",

        cursor: "pointer",

        marginTop: "10px"
    }
};

export default EditPack;