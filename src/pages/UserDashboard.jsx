// export default function UserDashboard() {

//     const myPacks = [
//         {
//             id: 1,
//             name: "Starter Pack",
//             apiLimit: 1000,
//             used: 320,
//             expiry: "30 Jun 2026",
//             status: "Active"
//         },
//         {
//             id: 2,
//             name: "Pro Pack",
//             apiLimit: 10000,
//             used: 5400,
//             expiry: "15 Jul 2026",
//             status: "Active"
//         }
//     ];

//     const availablePacks = [
//         {
//             id: 1,
//             name: "Basic",
//             price: 199,
//             apiLimit: 1000
//         },
//         {
//             id: 2,
//             name: "Professional",
//             price: 799,
//             apiLimit: 10000
//         },
//         {
//             id: 3,
//             name: "Enterprise",
//             price: 2499,
//             apiLimit: 100000
//         }
//     ];

//     const recentTransactions = [
//         {
//             id: 1,
//             amount: 799,
//             method: "Visa Credit Card",
//             status: "Success",
//             date: "28 May 2026"
//         },
//         {
//             id: 2,
//             amount: 199,
//             method: "Mastercard",
//             status: "Success",
//             date: "14 May 2026"
//         }
//     ];

//     return (

//         <div className="min-h-screen bg-slate-100 p-8 font-sans">

//             <div className="max-w-7xl mx-auto">

//                 {/* HEADER */}

//                 <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">

//                     <div>

//                         <h1 className="text-4xl font-bold text-slate-900">
//                             User Dashboard
//                         </h1>

//                         <p className="text-slate-500 mt-2">
//                             Manage subscriptions, monitor API usage, and purchase new packs.
//                         </p>

//                     </div>

//                     <div className="flex gap-3">

//                         <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow">
//                             Buy New Pack
//                         </button>

//                         <button className="bg-white border border-slate-300 px-5 py-3 rounded-xl shadow-sm">
//                             Billing History
//                         </button>

//                     </div>

//                 </div>

//                 {/* STATS */}

//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

//                     <div className="bg-white rounded-2xl p-6 shadow-sm">
//                         <p className="text-slate-500 text-sm">
//                             Active Packs
//                         </p>
//                         <h2 className="text-3xl font-bold mt-2">
//                             2
//                         </h2>
//                     </div>

//                     <div className="bg-white rounded-2xl p-6 shadow-sm">
//                         <p className="text-slate-500 text-sm">
//                             Total API Usage
//                         </p>
//                         <h2 className="text-3xl font-bold mt-2">
//                             5.7K
//                         </h2>
//                     </div>

//                     <div className="bg-white rounded-2xl p-6 shadow-sm">
//                         <p className="text-slate-500 text-sm">
//                             Monthly Spend
//                         </p>
//                         <h2 className="text-3xl font-bold mt-2">
//                             ₹998
//                         </h2>
//                     </div>

//                     <div className="bg-white rounded-2xl p-6 shadow-sm">
//                         <p className="text-slate-500 text-sm">
//                             Saved Cards
//                         </p>
//                         <h2 className="text-3xl font-bold mt-2">
//                             2
//                         </h2>
//                     </div>

//                 </div>

//                 {/* MY PACKS */}

//                 <div className="bg-white rounded-2xl shadow-sm p-6 mb-10">

//                     <div className="flex items-center justify-between mb-6">

//                         <h2 className="text-2xl font-semibold text-slate-900">
//                             My Active Packs
//                         </h2>

//                         <button className="text-blue-600 font-medium">
//                             View All
//                         </button>

//                     </div>

//                     <div className="overflow-x-auto">

//                         <table className="w-full border-collapse">

//                             <thead>

//                                 <tr className="bg-slate-100 text-left">

//                                     <th className="p-4 rounded-l-xl">
//                                         Pack Name
//                                     </th>

//                                     <th className="p-4">
//                                         API Limit
//                                     </th>

//                                     <th className="p-4">
//                                         Used
//                                     </th>

//                                     <th className="p-4">
//                                         Expiry
//                                     </th>

//                                     <th className="p-4">
//                                         Status
//                                     </th>

//                                     <th className="p-4 rounded-r-xl">
//                                         Actions
//                                     </th>

//                                 </tr>

//                             </thead>

//                             <tbody>

//                                 {
//                                     myPacks.map((pack) => (

//                                         <tr
//                                             key={pack.id}
//                                             className="border-b border-slate-200"
//                                         >

//                                             <td className="p-4 font-medium">
//                                                 {pack.name}
//                                             </td>

//                                             <td className="p-4">
//                                                 {pack.apiLimit}
//                                             </td>

//                                             <td className="p-4">
//                                                 {pack.used}
//                                             </td>

//                                             <td className="p-4">
//                                                 {pack.expiry}
//                                             </td>

//                                             <td className="p-4">

//                                                 <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
//                                                     {pack.status}
//                                                 </span>

//                                             </td>

//                                             <td className="p-4 flex gap-3">

//                                                 <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
//                                                     Upgrade
//                                                 </button>

//                                                 <button className="bg-slate-200 px-4 py-2 rounded-lg">
//                                                     Usage
//                                                 </button>

//                                             </td>

//                                         </tr>
//                                     ))
//                                 }

//                             </tbody>

//                         </table>

//                     </div>

//                 </div>

//                 {/* AVAILABLE PACKS */}

//                 <div className="mb-10">

//                     <div className="flex items-center justify-between mb-6">

//                         <h2 className="text-2xl font-semibold text-slate-900">
//                             Buy New API Packs
//                         </h2>

//                         <p className="text-slate-500">
//                             Secure payments via Credit / Debit Cards
//                         </p>

//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//                         {
//                             availablePacks.map((pack) => (

//                                 <div
//                                     key={pack.id}
//                                     className="bg-white rounded-2xl shadow-sm p-6 border border-slate-200"
//                                 >

//                                     <h3 className="text-2xl font-bold text-slate-900 mb-3">
//                                         {pack.name}
//                                     </h3>

//                                     <p className="text-4xl font-bold text-blue-600 mb-4">
//                                         ₹ {pack.price}
//                                     </p>

//                                     <p className="text-slate-600 mb-6">
//                                         API Limit: {pack.apiLimit}
//                                     </p>

//                                     <ul className="space-y-3 mb-8 text-slate-600">
//                                         <li>
//                                             ✔ Secure API Access
//                                         </li>
//                                         <li>
//                                             ✔ Monthly Usage Tracking
//                                         </li>
//                                         <li>
//                                             ✔ Credit Card Billing
//                                         </li>
//                                         <li>
//                                             ✔ Instant Activation
//                                         </li>
//                                     </ul>

//                                     <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold">
//                                         Buy Now
//                                     </button>

//                                 </div>
//                             ))
//                         }

//                     </div>

//                 </div>

//                 {/* PAYMENT METHODS + TRANSACTIONS */}

//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//                     <div className="bg-white rounded-2xl shadow-sm p-6">

//                         <h2 className="text-2xl font-semibold mb-6">
//                             Saved Payment Methods
//                         </h2>

//                         <div className="space-y-4">

//                             <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between">

//                                 <div>
//                                     <p className="font-semibold">
//                                         Visa ending in 4589
//                                     </p>
//                                     <p className="text-slate-500 text-sm">
//                                         Expires 08/28
//                                     </p>
//                                 </div>

//                                 <button className="text-blue-600 font-medium">
//                                     Manage
//                                 </button>

//                             </div>

//                             <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between">

//                                 <div>
//                                     <p className="font-semibold">
//                                         Mastercard ending in 9821
//                                     </p>
//                                     <p className="text-slate-500 text-sm">
//                                         Expires 11/27
//                                     </p>
//                                 </div>

//                                 <button className="text-blue-600 font-medium">
//                                     Manage
//                                 </button>

//                             </div>

//                         </div>

//                     </div>

//                     <div className="bg-white rounded-2xl shadow-sm p-6">

//                         <h2 className="text-2xl font-semibold mb-6">
//                             Recent Transactions
//                         </h2>

//                         <div className="space-y-4">

//                             {
//                                 recentTransactions.map((transaction) => (

//                                     <div
//                                         key={transaction.id}
//                                         className="border border-slate-200 rounded-xl p-4 flex items-center justify-between"
//                                     >

//                                         <div>

//                                             <p className="font-semibold">
//                                                 ₹ {transaction.amount}
//                                             </p>

//                                             <p className="text-sm text-slate-500">
//                                                 {transaction.method}
//                                             </p>

//                                         </div>

//                                         <div className="text-right">

//                                             <p className="text-green-600 font-semibold">
//                                                 {transaction.status}
//                                             </p>

//                                             <p className="text-sm text-slate-500">
//                                                 {transaction.date}
//                                             </p>

//                                         </div>

//                                     </div>
//                                 ))
//                             }

//                         </div>

//                     </div>

//                 </div>

//             </div>

//         </div>
//     );
// }
import Navbar from "../components/Navbar";
import { useEffect, useState, useCallback } from "react";


import dashboardService
    from "../services/dashboardService";

import transactionService
    from "../services/transactionService";

import packService
    from "../services/packService";
import PaymentModal
    from "../components/PaymentModal";

function UserDashboard() {

    /*
    =====================================================
                    STATES
    =====================================================
    */

    const [myPacks, setMyPacks] = useState([]);

    const [transactions, setTransactions] = useState([]);

    const [availablePacks, setAvailablePacks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [openPaymentModal, setOpenPaymentModal] =
        useState(false);

    const [selectedPack, setSelectedPack] =
        useState(null);

    /*
    =====================================================
                    FETCH DASHBOARD DATA
    =====================================================
    */

    const fetchDashboardData = useCallback(async () => {

        try {

            setLoading(true);

            /*
            ==========================================
                        FETCH USER PACKS
            ==========================================
            */

            const packsResponse =
                await dashboardService.getMyPacks();

            console.log(
                "USER PACKS:",
                packsResponse
            );

            setMyPacks(
                packsResponse.data
            );

            /*
            ==========================================
                    FETCH TRANSACTIONS
            ==========================================
            */

            const transactionsResponse =
                await transactionService
                    .getMyTransactions();

            console.log(
                "TRANSACTIONS:",
                transactionsResponse
            );

            setTransactions(
                transactionsResponse.data
            );

            /*
            ==========================================
                    FETCH AVAILABLE PACKS
            ==========================================
            */

            const availableResponse =
                await packService.getAllPacks();

            console.log(
                "AVAILABLE PACKS:",
                availableResponse
            );

            setAvailablePacks(
                availableResponse.data
            );

        } catch (error) {

            console.log(error);

            alert(
                "Failed to load dashboard data"
            );

        } finally {

            setLoading(false);
        }

    }, []);

    const handleBuyPack = (pack) => {

        setSelectedPack(pack);

        setOpenPaymentModal(true);
    };


    const handleConsumeApi = async (
        userPackId
    ) => {

        try {

            await dashboardService.consumeApi(
                userPackId
            );

            alert(
                "API Consumed Successfully"
            );

            fetchDashboardData();

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message
                ||
                "Failed to consume API"
            );
        }
    };

    /*
    =====================================================
                    LOAD ON PAGE LOAD
    =====================================================
    */

    // eslint-disable-next-line react-hooks/set-state-in-effect
    useEffect(() => {

        fetchDashboardData();

    }, [fetchDashboardData]);

    /*
    =====================================================
                    LOADING UI
    =====================================================
    */

    if (loading) {

        return (

            <div style={styles.loadingContainer}>

                <h1>
                    Loading Dashboard...
                </h1>

            </div>
        );
    }

    return (
        <>

            <Navbar />
            <div style={styles.container}>

                <div style={styles.wrapper}>

                    {/* HEADER */}

                    <div style={styles.header}>

                        <div>

                            <h1 style={styles.heading}>
                                User Dashboard
                            </h1>

                            <p style={styles.subheading}>
                                Manage subscriptions,
                                monitor usage,
                                and purchase new packs.
                            </p>

                        </div>

                    </div>

                    {/* STATS */}

                    <div style={styles.statsGrid}>

                        <div style={styles.statCard}>

                            <p style={styles.statLabel}>
                                Active Packs
                            </p>

                            <h2 style={styles.statValue}>
                                {myPacks.length}
                            </h2>

                        </div>

                        <div style={styles.statCard}>

                            <p style={styles.statLabel}>
                                Transactions
                            </p>

                            <h2 style={styles.statValue}>
                                {transactions.length}
                            </h2>

                        </div>

                        <div style={styles.statCard}>

                            <p style={styles.statLabel}>
                                Available Packs
                            </p>

                            <h2 style={styles.statValue}>
                                {availablePacks.length}
                            </h2>

                        </div>

                        <div style={styles.statCard}>

                            <p style={styles.statLabel}>
                                Total API Usage
                            </p>

                            <h2 style={styles.statValue}>

                                {

                                    myPacks.reduce(

                                        (total, pack) =>

                                            total +
                                            pack.usedCalls,

                                        0
                                    )
                                }

                            </h2>

                        </div>

                    </div>

                    {/* MY ACTIVE PACKS */}

                    <div style={styles.section}>

                        <div style={styles.sectionHeader}>

                            <h2 style={styles.sectionTitle}>
                                My Active Packs
                            </h2>

                        </div>

                        <div style={styles.packGrid}>

                            {

                                myPacks.length > 0 ? (

                                    myPacks.map((pack) => {

                                        const totalCalls =

                                            pack.usedCalls +
                                            pack.remainingCalls;

                                        const usagePercentage =

                                            totalCalls > 0

                                                ?

                                                Math.round(
                                                    (
                                                        pack.usedCalls /
                                                        totalCalls
                                                    ) * 100
                                                )

                                                :

                                                0;

                                        return (

                                            <div
                                                key={pack.id}
                                                style={styles.packCard}
                                            >

                                                <div
                                                    style={
                                                        styles.packTop
                                                    }
                                                >

                                                    <div>

                                                        <h3
                                                            style={
                                                                styles.packName
                                                            }
                                                        >
                                                            {pack.packName}
                                                        </h3>

                                                        <p
                                                            style={
                                                                styles.packType
                                                            }
                                                        >
                                                            API Subscription
                                                        </p>

                                                    </div>

                                                    <span
                                                        style={
                                                            styles.activeBadge
                                                        }
                                                    >
                                                        {pack.status}
                                                    </span>

                                                </div>

                                                {/* API USAGE */}

                                                <div
                                                    style={
                                                        styles.usageContainer
                                                    }
                                                >

                                                    <div
                                                        style={
                                                            styles.usageTop
                                                        }
                                                    >

                                                        <p>
                                                            API Usage
                                                        </p>

                                                        <p>
                                                            {
                                                                usagePercentage
                                                            }%
                                                        </p>

                                                    </div>

                                                    <div
                                                        style={
                                                            styles.progressBar
                                                        }
                                                    >

                                                        <div

                                                            style={{

                                                                ...styles.progressFill,

                                                                width:
                                                                    `${usagePercentage}%`
                                                            }}
                                                        />

                                                    </div>

                                                </div>

                                                {/* CALL DETAILS */}

                                                <div
                                                    style={
                                                        styles.callInfo
                                                    }
                                                >

                                                    <p>
                                                        Used:
                                                        <strong>
                                                            {" "}
                                                            {pack.usedCalls}
                                                        </strong>
                                                    </p>

                                                    <p>
                                                        Remaining:
                                                        <strong>
                                                            {" "}
                                                            {pack.remainingCalls}
                                                        </strong>
                                                    </p>


                                                </div>
                                                {/* <button

                                                    style={styles.consumeButton}

                                                    onClick={() => {
                                                        console.log(pack);
                                                        handleConsumeApi(pack.id)
                                                    }
                                                    }
                                                >
                                                    Consume API
                                                </button> */}



                                            </div>
                                        );
                                    })

                                ) : (

                                    <div style={styles.emptyCard}>

                                        <h3>
                                            No Active Packs
                                        </h3>

                                        <p>
                                            Purchase a plan to start using APIs
                                        </p>

                                    </div>
                                )
                            }

                        </div>

                    </div>

                    {/* AVAILABLE PACKS */}

                    <div style={styles.section}>

                        <div style={styles.sectionHeader}>

                            <h2 style={styles.sectionTitle}>
                                Available API Packs
                            </h2>

                        </div>

                        <div style={styles.packGrid}>

                            {

                                availablePacks.map((pack) => (

                                    <div
                                        key={pack.id}
                                        style={styles.pricingCard}
                                    >

                                        <h2 style={styles.pricePackName}>
                                            {pack.packName}
                                        </h2>

                                        <h1 style={styles.priceText}>
                                            ₹ {pack.price}
                                        </h1>

                                        <p style={styles.limitText}>
                                            API Limit:
                                            {" "}
                                            {pack.apiLimit}
                                        </p>

                                        <div
                                            style={
                                                styles.featuresContainer
                                            }
                                        >

                                            <p>
                                                ✔ Secure API Access
                                            </p>

                                            <p>
                                                ✔ Usage Monitoring
                                            </p>

                                            <p>
                                                ✔ Instant Activation
                                            </p>

                                            <p>
                                                ✔ Dashboard Analytics
                                            </p>

                                        </div>


                                        <button

                                            style={styles.buyButton}

                                            onClick={() =>
                                                handleBuyPack(pack)
                                            }
                                        >
                                            Buy Now
                                        </button>
                                    </div>
                                ))
                            }

                        </div>

                    </div>

                    {/* RECENT TRANSACTIONS */}

                    <div style={styles.section}>

                        <div style={styles.sectionHeader}>

                            <h2 style={styles.sectionTitle}>
                                Recent Transactions
                            </h2>

                        </div>

                        <div style={styles.transactionContainer}>

                            {

                                transactions.length > 0 ? (

                                    transactions.map((transaction) => (

                                        <div
                                            key={
                                                transaction.transactionId
                                            }

                                            style={
                                                styles.transactionCard
                                            }
                                        >

                                            <div>

                                                <h3>
                                                    {
                                                        transaction.packName
                                                    }
                                                </h3>

                                                <p
                                                    style={
                                                        styles.transactionId
                                                    }
                                                >
                                                    {
                                                        transaction.transactionId
                                                    }
                                                </p>

                                            </div>

                                            <div
                                                style={
                                                    styles.transactionRight
                                                }
                                            >

                                                <h3>
                                                    ₹ {
                                                        transaction.amount
                                                    }
                                                </h3>

                                                <span
                                                    style={
                                                        styles.successBadge
                                                    }
                                                >
                                                    {
                                                        transaction.paymentStatus
                                                    }
                                                </span>

                                            </div>

                                        </div>
                                    ))

                                ) : (

                                    <div style={styles.emptyCard}>

                                        <h3>
                                            No Transactions Found
                                        </h3>

                                    </div>
                                )
                            }

                        </div>

                    </div>



                </div>
                <PaymentModal

                    open={openPaymentModal}

                    onClose={() =>
                        setOpenPaymentModal(false)
                    }

                    selectedPack={selectedPack}

                    refreshDashboard={
                        fetchDashboardData
                    }
                />

            </div>
        </>
    );
}

const styles = {

    container: {
        minHeight: "100vh",
        background: "#f1f5f9",
        padding: "40px",
        fontFamily: "Arial"
    },

    wrapper: {
        maxWidth: "1400px",
        margin: "0 auto"
    },

    loadingContainer: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },

    header: {
        marginBottom: "40px"
    },

    heading: {
        fontSize: "42px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "10px"
    },

    subheading: {
        color: "#64748b",
        fontSize: "17px"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "25px",
        marginBottom: "45px"
    },

    statCard: {
        background: "white",
        padding: "28px",
        borderRadius: "24px",
        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.06)"
    },

    statLabel: {
        color: "#64748b",
        marginBottom: "12px"
    },

    statValue: {
        fontSize: "36px",
        fontWeight: "bold",
        color: "#111827"
    },

    section: {
        marginBottom: "50px"
    },

    sectionHeader: {
        marginBottom: "25px"
    },

    sectionTitle: {
        fontSize: "30px",
        fontWeight: "bold",
        color: "#111827"
    },

    packGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "25px"
    },

    packCard: {
        background: "white",
        borderRadius: "24px",
        padding: "28px",
        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.06)"
    },

    packTop: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
    },

    packName: {
        fontSize: "28px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "5px"
    },

    packType: {
        color: "#64748b"
    },

    activeBadge: {
        background: "#dcfce7",
        color: "#166534",
        padding: "8px 14px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold"
    },

    usageContainer: {
        marginBottom: "25px"
    },

    usageTop: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "10px"
    },

    progressBar: {
        width: "100%",
        height: "14px",
        background: "#e5e7eb",
        borderRadius: "999px",
        overflow: "hidden"
    },

    progressFill: {
        height: "100%",
        background: "#2563eb",
        borderRadius: "999px"
    },

    callInfo: {
        display: "flex",
        justifyContent: "space-between",
        color: "#374151"
    },

    pricingCard: {
        background: "white",
        borderRadius: "24px",
        padding: "32px",
        boxShadow:
            "0px 8px 25px rgba(0,0,0,0.06)"
    },

    pricePackName: {
        fontSize: "30px",
        fontWeight: "bold",
        color: "#111827",
        marginBottom: "20px"
    },

    priceText: {
        fontSize: "52px",
        color: "#2563eb",
        marginBottom: "15px"
    },

    limitText: {
        color: "#64748b",
        marginBottom: "25px"
    },

    featuresContainer: {
        marginBottom: "30px",
        lineHeight: "2"
    },

    buyButton: {
        width: "100%",
        padding: "16px",
        border: "none",
        borderRadius: "14px",
        background: "#2563eb",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        fontSize: "16px"
    },

    transactionContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },

    transactionCard: {
        background: "white",
        borderRadius: "20px",
        padding: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow:
            "0px 8px 20px rgba(0,0,0,0.05)"
    },

    transactionRight: {
        textAlign: "right"
    },

    transactionId: {
        color: "#64748b",
        marginTop: "6px",
        fontSize: "14px"
    },

    successBadge: {
        background: "#dcfce7",
        color: "#166534",
        padding: "6px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "bold"
    },
    consumeButton: {

        marginTop: "20px",

        width: "100%",

        padding: "14px",

        border: "none",

        borderRadius: "12px",

        background: "#111827",

        color: "white",

        fontWeight: "bold",

        cursor: "pointer"
    },

    emptyCard: {
        background: "white",
        padding: "50px",
        borderRadius: "24px",
        textAlign: "center",
        boxShadow:
            "0px 8px 20px rgba(0,0,0,0.05)"
    }

};

export default UserDashboard;