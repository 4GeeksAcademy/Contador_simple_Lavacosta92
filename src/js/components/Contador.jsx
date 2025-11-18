import { useEffect, useState } from "react";

const contador = () => {
    const[ contador, setcontador] = useState()



    const aumentar = () => {
   return setcontador(contador+1)
    };

    const disminuir = () => {
        return setcontador(contador-1)
    };

useEffect(() => {})

return( 
<div className="Contador">

<h1>Contador</h1>
<h2>{contador}</h2>
<button>aumentar</button>
<button>disminuir</button>
</div>

);
}

export default Contador;
