import './App.css'
import AuthUser from "./Pages/Auth.jsx";
import Home from "./Pages/Home.jsx";
import { useAuth } from '/src/hooks/useAuth.jsx';
import {Container} from "@mui/material";

function App() {
    const { token } = useAuth();
  return (
    <>
        <Container maxWidth="sm">
            {token ? <Home /> : <AuthUser></AuthUser>}
        </Container>
    </>
  )
}

export default App
