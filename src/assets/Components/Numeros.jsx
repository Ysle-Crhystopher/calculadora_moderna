
 import React, { useState } from "react";

 export default function Curtidas() {
     const [curtida, setCurtida] = useState(0);

 const incrementador = () => {
         setCurtida(curtida + 1);
     }
     return (
         <div>
            <h1> Curtida: {curtida} </h1>
            <button onClick={incrementador}> Curtir </button>
         </div>
         );
     }
