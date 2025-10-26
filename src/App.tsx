import './App.css'
import {FactList} from "./Components/Fact/FactList.tsx";
import {Title} from "./Components/Title.tsx";
import {type FC, useState} from "react";
import {BreedList} from "./Components/Breed/BreedList.tsx";

export const App: FC = ()=> {
    const [isGetFacts, setIsGetFacts] = useState(false);
    const [isGetBreeds, setIsGetBreeds] = useState(false);
    const [loadingFacts, setLoadingFacts] = useState<boolean>(false);
    const [loadingBreeds, setLoadingBreeds] = useState<boolean>(false);

    return (
        <>
            <Title/>
            <button onClick={() => {
                setIsGetFacts(!isGetFacts)
                setIsGetBreeds(false)
            }}
            disabled={loadingFacts}
            >
                {isGetFacts && 'Hide facts'}
                {!isGetFacts && 'Show facts'}
            </button>

            <button onClick={() => {
                setIsGetBreeds(!isGetBreeds)
                setIsGetFacts(false)
            }}
            disabled={loadingBreeds}
            >
                {isGetBreeds && 'Hide breeds'}
                {!isGetBreeds && 'Show breeds'}
            </button>

            <div>
                {isGetFacts && <FactList key={'FactList'} onLoading={setLoadingFacts} loading={loadingFacts}/>}
            </div>

            <div>{isGetBreeds && <BreedList key={'BreedList'} onLoading={setLoadingBreeds} loading={loadingBreeds}/>}</div>
        </>
    )
}