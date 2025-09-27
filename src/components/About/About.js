import Navbar from '../Navbar/Navbar';
import style from './About.module.css';

function About() {
    return (
        <div className={style.container}>
            <Navbar />
            <h1>Ini Adalah About</h1>
        </div>
    )
}

export default About;