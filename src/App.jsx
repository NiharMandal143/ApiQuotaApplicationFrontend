import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ViewPacks from "./pages/ViewPacks";
import CreatePack from "./pages/CreatePack";
import MyPacks from "./pages/MyPacks";
import BuyPack from "./pages/BuyPack";
import EditPack from "./pages/EditPack";

function App() {

    return (

        // <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<LoginPage />}
                />

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/user-dashboard"
                    element={<UserDashboard />}
                />

                <Route
                    path="/view-packs"
                    element={<ViewPacks />}
                />

                <Route
                    path="/create-pack"
                    element={<CreatePack />}
                />

                <Route
                    path="/my-packs"
                    element={<MyPacks />}
                />

                <Route
                    path="/buy-pack"
                    element={<BuyPack />}
                />

                <Route
                    path="/edit-pack/:id"
                    element={<EditPack />}
                />

            </Routes>

        // </BrowserRouter>
    );
}

export default App; 