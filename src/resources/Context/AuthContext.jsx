import {createContext, useContext, useState} from "react";

const AuthContext = createContext(null);
const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY;

export function AuthProvider ({children}){
    const [utilizador, setUtilizador] = useState(() => {
        try{
            const guardado = localStorage.getItem(STORAGE_KEY);
            return guardado ? JSON.parse(guardado) : null;
        }
        catch {
            return null;
        }
    });

    const login = (dadosUtilizador) => {
        setUtilizador(dadosUtilizador);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosUtilizador));
    };

    const logout = () => {
        setUtilizador(null);
        localStorage.removeItem(STORAGE_KEY);
    };

    return (
        <AuthContext.Provider value={{utilizador, login, logout}}>
            {children}
        </AuthContext.Provider>
    );

}

export function useAuth(){
    const context = useContext(AuthContext);
    if (!context){
        throw new Error('useAuth deve ser usado no authProvider');
    }
    return context;
}