import { useEffect } from "react";
import unitDetails from "./UnitDetails";
function Home(){
    useEffect(()=>{
        fetch("")
        .then(res=>res.json)
        .then(data => setUnits(data))
        .catch(err => console.error("Error fetching"))
    })
    return (
        <div>
            {unitDetails.map(unit => (
                <UnitDetails key={unit.id} unit ={unit}/>
            ))}
        </div>
    )
}
export default Home;