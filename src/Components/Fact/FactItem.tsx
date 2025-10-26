import type {Fact} from "../../Models/Fact.tsx";
import styles from './FactItem.module.css';
import {Like} from "../Like/Like.tsx";

export const FactItem = ({fact}: Fact) => {

    return (
        <div>
            <h2 className={styles.FactItem}>{fact}</h2>
            <Like />
        </div>
    )
}