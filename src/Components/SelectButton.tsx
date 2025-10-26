import type {SelectButtonProps} from "../Models/SelectButtonProps.tsx";

export const SelectButton = ({setCurrent, current, loading}: SelectButtonProps)=>  {
    const handleOnClickNext= () => {setCurrent(current + 1)}
    const handleOnClickPrevious = () => {setCurrent(Math.max(1, current - 1))}

    return(
        <>
            <button onClick={handleOnClickPrevious} disabled={current <= 1 || loading}> ← Previous</button>

            <button onClick={handleOnClickNext} disabled={loading}>Next →</button>
        </>
    );
}