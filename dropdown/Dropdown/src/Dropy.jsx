import React from 'react'
import { useState } from 'react'

function Dropy() {

    const[state, setState] = useState("Delhi");
    const [country, setCountry] = useState("India");

    let countries = ["India", "America", "Pakistan"]


  return (
    <>
    <div>Dropy</div>
    {/* <input style={{width:"200px"}} name='select countries' > */}

    <select style={{width:"400px", height:"50px"}} name='countries'>
        <option>{country}</option>
        <option>{country}</option>
        <option>{country}</option>
    </select>

<select onSelect={handleSelectState} style={{width:"400px",height:"50px"}} name='states' id='state'>
         <option>{state}</option>
        <option>{state}</option>
        <option>{state}</option>
</select>
    
    {/* </input> */}
    {/* <input style={{width:"200px", marginLeft:"4px"}} name='select states'></input> */}
    </>
  )
}

export default Dropy
