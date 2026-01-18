import { useNavigate } from "react-router-dom"


const Login = () => {

    const navigate = useNavigate();

    const handleLoginEvent = () => {
        console.log('Login Clicked')
        navigate('/about')
    }

    return (<>
        <button onClick={() => handleLoginEvent()}>Login</button>
    </>)
}

export default Login;