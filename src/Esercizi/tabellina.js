import React from 'react'

const Tabellina = ({n}) => {
    const numArray = [0,1,2,3,4,5,6,7,8,9,10]
    return (
        <div>
            {numArray.map((num) => (
                <p>{num*n}</p>
            ))}
        </div>
    )
}



export default Tabellina