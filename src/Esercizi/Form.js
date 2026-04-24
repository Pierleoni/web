import React, { useState } from 'react'

const Form = () => {
    const [nome, setNome] = useState("");
    const [cognome, setCognome] = useState("");
    const [persone, setPersone] = useState([])
    const gestioneDati= (e)=>{
        e.preventDefault(); //ti previene l'evento di defualt
        
        if (nome && cognome){
            setPersone([...persone,{
                nome,
                cognome
            }])
            setNome("")
            setCognome("")
        }else{
            alert("valorizza nome e cognome")
        }
    }

    // const handleChange = (e)=>{

    // }



    return(
    <div className="container">
        <form className="row g-3" onSubmit={gestioneDati}>
        <div className="col-md-6 mb-3">
        <label htmlFor="exampleInputEmail1" className="form-label">
            Nome:
            <br></br></label>
            <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            onChange={(e)=>{setNome(e.target.value)}}
        />
        </div>
        
        <br></br><div className="col-md-6 mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label">
            Cognome:
            <br></br></label>
            <input
            type="text"
            className="form-control"
            id="exampleInputPassword1"
            onChange={(e)=>{setCognome(e.target.value)}}
            />
        </div>

        <button type="submit" className="btn btn-primary">
            Submit
        </button>
        </form>
        <div>
            {
                persone.map((p)=>{
                    return (<p>{p.nome} {p.cognome}</p>)
                })
            }
        </div>
    </div>

)}

export default Form