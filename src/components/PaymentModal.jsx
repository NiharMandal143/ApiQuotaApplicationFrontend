import { useState } from "react";

import purchaseService
from "../services/purchaseService";

function PaymentModal({

    open,

    onClose,

    selectedPack,

    refreshDashboard
}) {

    /*
    =====================================================
                    STATES
    =====================================================
    */

    const [cardHolderName, setCardHolderName] =
        useState("");

    const [cardNumber, setCardNumber] =
        useState("");

    const [expiryDate, setExpiryDate] =
        useState("");

    const [cvv, setCvv] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    /*
    =====================================================
                    CLOSE MODAL
    =====================================================
    */
if(!open || !selectedPack) {

    return null;
}

    /*
    =====================================================
                    HANDLE PAYMENT
    =====================================================
    */

    const handlePayment = async () => {

        /*
        ==========================================
                    VALIDATIONS
        ==========================================
        */

        if(

            !cardHolderName ||

            !cardNumber ||

            !expiryDate ||

            !cvv
        ) {

            alert(
                "Please fill all fields"
            );

            return;
        }

        try {

            setLoading(true);

            /*
            ==========================================
                    PURCHASE REQUEST
            ==========================================
            */

            const purchaseData = {

                packId:
                    selectedPack.id,

                cardHolderName,

                cardNumber,

                expiryDate,

                cvv
            };

            console.log(
                "PURCHASE DATA:",
                purchaseData
            );

            const response =

                await purchaseService.buyPack(
                    purchaseData
                );

            console.log(response);

            /*
            ==========================================
                    SUCCESS
            ==========================================
            */

            alert(
                "Pack Purchased Successfully"
            );

            /*
            ==========================================
                    REFRESH DASHBOARD
            ==========================================
            */

            refreshDashboard();

            /*
            ==========================================
                    CLOSE MODAL
            ==========================================
            */

            onClose();

            /*
            ==========================================
                    CLEAR FORM
            ==========================================
            */

            setCardHolderName("");

            setCardNumber("");

            setExpiryDate("");

            setCvv("");

        } catch(error) {

            console.log(error);

            /*
            ==========================================
                    PAYMENT FAILED
            ==========================================
            */

            if(
                error.response &&
                error.response.data
            ) {

                alert(
                    error.response
                        .data
                        .message
                );

            } else {

                alert(
                    "Payment Failed"
                );
            }

        } finally {

            setLoading(false);
        }
    };

    return (

        <div style={styles.overlay}>

            <div style={styles.modal}>

                {/* HEADER */}

                <div style={styles.header}>

                    <div>

                        <h2 style={styles.heading}>
                            Complete Payment
                        </h2>

                        <p style={styles.subheading}>
                            Secure payment gateway
                        </p>

                    </div>

                    <button
                        style={styles.closeButton}
                        onClick={onClose}
                    >
                        ✕
                    </button>

                </div>

                {/* PACK DETAILS */}

                <div style={styles.packCard}>

                    <h3 style={styles.packName}>
                        {
                            selectedPack.packName
                        }
                    </h3>

                    <h1 style={styles.price}>
                        ₹ {
                            selectedPack.price
                        }
                    </h1>

                    <p style={styles.apiLimit}>
                        API Limit:
                        {" "}
                        {
                            selectedPack.apiLimit
                        }
                    </p>

                </div>

                {/* FORM */}

                <div style={styles.formGroup}>

                    <label style={styles.label}>
                        Card Holder Name
                    </label>

                    <input
                        type="text"

                        placeholder="Enter Card Holder Name"

                        value={cardHolderName}

                        onChange={(e) =>
                            setCardHolderName(
                                e.target.value
                            )
                        }

                        style={styles.input}
                    />

                </div>

                <div style={styles.formGroup}>

                    <label style={styles.label}>
                        Card Number
                    </label>

                    <input
                        type="text"

                        placeholder="1234 5678 9012 3456"

                        value={cardNumber}

                        onChange={(e) =>
                            setCardNumber(
                                e.target.value
                            )
                        }

                        style={styles.input}
                    />

                </div>

                <div style={styles.row}>

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            Expiry Date
                        </label>

                        <input
                            type="text"

                            placeholder="MM/YY"

                            value={expiryDate}

                            onChange={(e) =>
                                setExpiryDate(
                                    e.target.value
                                )
                            }

                            style={styles.input}
                        />

                    </div>

                    <div style={styles.formGroup}>

                        <label style={styles.label}>
                            CVV
                        </label>

                        <input
                            type="password"

                            placeholder="123"

                            value={cvv}

                            onChange={(e) =>
                                setCvv(
                                    e.target.value
                                )
                            }

                            style={styles.input}
                        />

                    </div>

                </div>

                {/* BUTTONS */}

                <div style={styles.buttonContainer}>

                    <button
                        style={styles.cancelButton}
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button

                        style={styles.payButton}

                        onClick={handlePayment}

                        disabled={loading}
                    >

                        {

                            loading

                            ?

                            "Processing..."

                            :

                            "Confirm Payment"
                        }

                    </button>

                </div>

            </div>

        </div>
    );
}

const styles = {

    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background:
            "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999
    },

    modal: {
        width: "100%",
        maxWidth: "550px",
        background: "white",
        borderRadius: "28px",
        padding: "35px",
        boxShadow:
            "0px 10px 40px rgba(0,0,0,0.15)"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
    },

    heading: {
        fontSize: "30px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "5px"
    },

    subheading: {
        color: "#64748b"
    },

    closeButton: {
        border: "none",
        background: "#f1f5f9",
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        cursor: "pointer",
        fontSize: "18px"
    },

    packCard: {
        background: "#f8fafc",
        borderRadius: "20px",
        padding: "25px",
        marginBottom: "30px"
    },

    packName: {
        fontSize: "28px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "10px"
    },

    price: {
        fontSize: "44px",
        color: "#2563eb",
        marginBottom: "10px"
    },

    apiLimit: {
        color: "#64748b"
    },

    formGroup: {
        marginBottom: "22px",
        flex: 1
    },

    label: {
        display: "block",
        marginBottom: "10px",
        color: "#374151",
        fontWeight: "bold"
    },

    input: {
        width: "100%",
        padding: "15px",
        borderRadius: "14px",
        border: "1px solid #d1d5db",
        outline: "none",
        fontSize: "15px",
        boxSizing: "border-box"
    },

    row: {
        display: "flex",
        gap: "20px"
    },

    buttonContainer: {
        display: "flex",
        gap: "18px",
        marginTop: "20px"
    },

    cancelButton: {
        flex: 1,
        padding: "16px",
        border: "none",
        borderRadius: "14px",
        background: "#e5e7eb",
        cursor: "pointer",
        fontWeight: "bold"
    },

    payButton: {
        flex: 1,
        padding: "16px",
        border: "none",
        borderRadius: "14px",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "15px"
    }
};

export default PaymentModal;