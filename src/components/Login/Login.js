import Navbar from '../Navbar/Navbar';
import style from './Login.module.css';

function Login() {
    return (
        <div className={style.container}>
            <Navbar />
            <h1>Ini Adalah Login</h1>
        </div>
    )
}

export default Login;