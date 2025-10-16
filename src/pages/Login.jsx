import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";



export default function Login() {
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            await signInWithPopup(auth, provider);
            navigate('/dashboard');
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    return (
        <div>
            <h1 className=''>Login Page</h1>
            <button onClick={handleLogin} className="">Login with Google</button>
        </div>
    );
}
