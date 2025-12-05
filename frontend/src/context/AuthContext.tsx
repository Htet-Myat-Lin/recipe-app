import React, {
    createContext,
    type Dispatch,
    type ReactNode,
    useContext,
    useEffect,
    useState
} from "react";
import {api} from "../helpers/api.ts";

interface IUser {
    _id: string;
    email: string;
    username: string;
    password?: string;
    role: string;
    createdAt?: Date;
    updatedAt?: Date;
}

interface AuthContextType {
    user: IUser | null;
    setUser: Dispatch<React.SetStateAction<IUser | null>>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children } : { children: ReactNode }) => {
    const [user, setUser] = useState<IUser | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        try{
            setLoading(true);
            const response = await api.get('/users/get-user');
            if(response.data && response.data.success){
                setUser(response.data.user)
            }
        } catch(e) {
            console.log(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUser().catch(e => console.log(e));
    },[])

    return (
        <AuthContext.Provider value={{user, setUser, loading}}>
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const ctx = useContext(AuthContext);

    if (!ctx) {
        throw new Error("useAuth must be used within UserProvider");
    }

    return ctx;
};