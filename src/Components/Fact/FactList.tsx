import {useEffect, useState} from "react";
import type {Fact} from "../../Models/Fact.tsx";
import {FactItem} from "./FactItem.tsx";
import axios from "axios";
import {Loading} from "../Loading.tsx";
import {ErrorMessage} from "../Error/ErrorMessage.tsx";
import type {FactListProps} from "../../Models/FactListProps.tsx";
import {SelectButton} from "../SelectButton.tsx";

export const FactList = ({onLoading, loading}: FactListProps) => {
    const [facts, setFacts] = useState<Fact[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
            onLoading(true);
            setError(null);
            let path = 'https://catfact.ninja/facts';
            if (currentPage > 0)
                path = path + `?page=${currentPage}`;

            axios
                .get(path)
                .then(response => setFacts(response?.data.data))
                .catch(err => {
                    if(err instanceof Error)
                        setError(err);
                })
                .finally(() => {
                    onLoading(false);
                });
    }, [currentPage]);

    return (
        <>
            <h4>Current page number: {currentPage}</h4>

            <SelectButton key={'SelectButtonFactList'} setCurrent={setCurrentPage} current={currentPage} loading={loading}/>

            {loading && <Loading key={'FactList'} loading={loading}/>}
            {!loading && error && <ErrorMessage key={error?.name} message={error?.message} />}

            {!loading && !error && facts?.length == 0 && <div>No facts</div>}

            {!loading && !error &&
                <div>
                    { facts?.length > 0 && facts?.map((f: Fact, i: number) =>
                        <FactItem key={`${i}-${f?.length}-${f?.fact}`} fact={f?.fact} length={f?.length}/>
                    )}
                </div>
            }
        </>
    )
}


