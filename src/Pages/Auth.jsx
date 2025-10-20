import {AuthProvider} from "../Context/AuthContext.jsx";
import LoginForm from "../Components/LoginForm.jsx";

export default function AuthUser () {

    return (
        <AuthProvider>
            <LoginForm />
        </AuthProvider>
    )
}