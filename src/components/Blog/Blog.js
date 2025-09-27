import Navbar from '../Navbar/Navbar';
import style from './Blog.module.css';

function Blog() {
    return (
        <div className={style.container}>
            <Navbar />
            <h1>Ini Adalah Blog</h1>
        </div>
    )
}

export default Blog;