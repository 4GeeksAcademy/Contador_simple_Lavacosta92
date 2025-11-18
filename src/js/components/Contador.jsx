import React,{ useEffect, useState } from "react";

const Contador = () => {

    const [Contador, setcontador] = useState(0)

    const aumentar = () => {
   return setcontador(Contador + 1)
    };

    const disminuir = () => {
        return setcontador(Contador - 1)
    };

useEffect( () => {
console.log(`Pagina contador y tiene un valor: ${Contador}`)
}, [Contador])

    return( 
        <div className="Contador">

        <h1>Contador</h1>
        <h2>{Contador}</h2>
        <button onClick={aumentar}>+ aumentar</button>
        <button onClick={disminuir}>- disminuir</button>
        </div>
    );
}

export default Contador;
