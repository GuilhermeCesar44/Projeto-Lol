'use client'

import { CHAMPIONS } from "@/src/data/champions";
import { useState } from "react";
import Timer from "../src/components/Timer";
import Champions from "@/src/components/ChampionGrid";
import Filter from "@/src/components/ChampionFilter";



  interface Champion {
  id: string;
  nome: string;
  rota: string;
  imagem: string;
}

export default function Home() {
  const [rotaAtiva, setRotaAtiva] = useState('ALL')
  const [busca, setBusca] = useState('')
  const [confirmar, setConfirmar] = useState(true)
  const [campeaoSelecionado,setCampeaoSelecionado] = useState<Champion | null>(null);
  const [campeaoSorteado, setCampeaoSorteado] = useState<Champion | null>(null);




 function handleSortearCampeao() {
  const  campeaoAleatorio = Math.floor(Math.random() * CHAMPIONS.length)
  const escolhido = CHAMPIONS[campeaoAleatorio]
  setCampeaoSorteado(escolhido)


}
   
  

  return(
    <div className="flex justify-between w-full h-screen p-4 overflow-hidden">
      
    {/*TIME AZUL*/} 
  <div className="flex flex-col gap-4"> 
     <div 
      className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 1</div>
     <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 2</div>
     <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 3</div>
     <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 4</div>
     <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 5</div>
    
    
  <div className="flex flex-row justify-between gap-1 w-64 mt-2">
    <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
    <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
    <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
    <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
    <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
  </div>  
  
  </div>



  <div className="flex flex-col items-center flex-1 h-full min-h-0 mx-4 gap-4">
      <div className="w-40 h-20 border border-transparent  backdrop-blur-md rounded-lg flex flex-col items-center justify-center shadow-lg text-3xl text-slate-200">
        
        <Timer/>
      </div>
      
      <Filter
      rotaAtiva={rotaAtiva}
      setRotaAtiva={setRotaAtiva}
      busca={busca}
      setBusca={setBusca} 
      />
      <Champions rotaAtiva={rotaAtiva}
       busca={busca}
       />
  </div>

  


    {/*TIME VERMELHO*/}
  <div className="flex flex-col gap-4">
    <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 6</div>
    <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 7</div>
    <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 8</div>
    <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 9</div>
    <div className="w-64 h-25 border-2 border-white rounded-lg flex items-end justify-end p-2">Summoner 10</div>



    <div className="flex flex-row justify-between gap-1 w-64 mt-2">
      <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
      <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
      <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
      <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
      <div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" />
    </div>

  
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 ">
      <button 
      type="button"
      disabled={!campeaoSelecionado || confirmar}
      onClick={() =>{
        handleSortearCampeao()
        console.log("Sorteado:", campeaoSorteado)
        setConfirmar(true)}}
      className="w-40 h-20 border border-gray-400  rounded-lg flex items-center justify-center cursor-pointer">Confirmar</button>
    </div>

  
  </div>

  

</div>
  )}