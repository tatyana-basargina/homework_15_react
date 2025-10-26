import {useEffect, useState} from "react";
import type {Breed} from "../../Models/Breed.tsx";
import axios from "axios";
import {ErrorMessage} from "../Error/ErrorMessage.tsx";
import {Loading} from "../Loading.tsx";
import type {BreedListProps} from "../../Models/BreedListProps.tsx";
import {SelectButton} from "../SelectButton.tsx";

export const BreedList = ({onLoading, loading}: BreedListProps) => {

    const [breeds, setBreeds] = useState<Breed[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [limit, setLimit] = useState(-1);

    useEffect(() => {
        onLoading(true);
        setError(null);
        const path = 'https://catfact.ninja/breeds/' + `?limit=${limit}`;

        axios.get(path).then(response => setBreeds(response?.data.data))
            .catch(err =>
            {
                console.log(err?.message);

                if(err instanceof Error)
                    setError(err);
            })
            .finally(() => {
                onLoading(false);
            });
    }, [limit]);

    return (
        <>
            <h4>Current limit: {limit}</h4>
            <SelectButton key={'SelectButton'} setCurrent={setLimit} current={limit} loading={loading}/>
            <Loading key={'BreedListBreedList'} loading={loading}/>
            {!loading && error && <ErrorMessage key={error?.name} message={error?.message} />}
            {!loading && !error && breeds?.map((b: Breed) => <div key={b?.breed}>{b?.breed}</div>)}
        </>
    );
}