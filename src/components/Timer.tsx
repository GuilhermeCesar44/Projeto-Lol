    'use client'
import { useEffect, useState } from "react";

export default function Timer() {
    const [segundos, setSegundos] = useState(30);
    const limite = 0;

    useEffect(() => {
     const intervalo = setInterval(() => {
      setSegundos((prevSegundos) => {
        if(prevSegundos <= limite) {
          clearInterval(intervalo);
          return limite;
        }

        return prevSegundos - 1;
      });
    }, 1000);

    
    return () => clearInterval(intervalo);
  },[]);
    return segundos;
}
