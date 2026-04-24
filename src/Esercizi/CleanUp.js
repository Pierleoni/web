import React, { useEffect, useState } from 'react'

const CleanUp = () => {
    
    const [size, setSize] = useState(window.innerWidth) //inizializza i size alla larghezza del video

    const dimensione = ()=>{
        setSize(window.innerWidth)
    }
    useEffect(()=>{ //al render del componente aggiungi un evento su Onresize che esegue dimensione
        window.addEventListener("resize", dimensione)
        return (()=>{
            window.removeEventListener("resize", dimensione)
        })
    })
    return (
    <h1>Dimensione a video del browser: 
        <br></br>
        {size}</h1>
    )
}

export default CleanUp