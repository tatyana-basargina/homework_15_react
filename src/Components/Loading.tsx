import type {LoadingProps} from "../Models/LoadingProps.tsx";

export const Loading = ({ loading }: LoadingProps)=> {
    return (
        <div>{loading && 'Loading...'}</div>
    );
}