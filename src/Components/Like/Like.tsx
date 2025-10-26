import {useState} from "react";
import styles from './Like.module.css';

export const Like = () => {
    const [countLike, setLike] = useState(0);

    const handleOnClickLike = () => {
        setLike(countLike + 1)
    }
    const handleOnClickDislike = () => {
        setLike(countLike - 1)
    }

    return (
        <div className={styles.like}>
            <h3>{countLike}</h3>
            <button className={styles.likeButton} onClick={handleOnClickLike}>👍</button>
            <button className={styles.dislikeButton} onClick={handleOnClickDislike}>👎</button>
        </div>
    )
}