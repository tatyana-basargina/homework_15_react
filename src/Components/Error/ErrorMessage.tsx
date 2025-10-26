import styles from './ErrorMessage.module.css';
import type {ErrorMessageProps} from "../../Models/ErrorMessageProps.tsx";

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
    return (
        <div className={styles.errorMessage}>{message}</div>
    )
}