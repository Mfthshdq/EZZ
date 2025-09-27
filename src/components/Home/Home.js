import Navbar from '../Navbar/Navbar';
import style from './Home.module.css';

function Home() {
    return (
        <div className={style.container}>
            <Navbar />
            <h1>Ini Adalah Home</h1>
        </div>
    )
}

export default Home;