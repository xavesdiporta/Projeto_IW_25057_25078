import {Navigate} from "react-router-dom";
import {useAuth} from "../resources/Context/AuthContext.jsx";

export default function ProtectedRoute({children})    {
    const {utilizador, loading} = useAuth();

    if(loading) {
        return null;
    }

    if(!utilizador)   {
        return <Navigate to="/register" replace />;
    }
    return children;
}