import React, { useState } from 'react'





const Contatore = () => {
    const [count, setCount] = useState(0)
    const decrementa = ()=>{
        setCount(count-1)
    
    }
    const incrementa= () => {
        setCount(count+1)
    }

    
    return (
    <div>
        <h2>{count}</h2>
        <button onClick={incrementa}>Incrementa</button>
        
        <button onClick={decrementa}>Decrementa</button>
    </div>
    
    )
}

export default Contatore