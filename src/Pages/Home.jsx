import {useAuth} from "../hooks/useAuth.jsx";
import Menu from '/src/Components/Menu.jsx';

export default function Home() {
    const { user, token } = useAuth()
    console.log(user);
    console.log(token);
    return (
        <>
            <Menu />
        </>
    )
}