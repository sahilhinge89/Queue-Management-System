import "./App.css";
import React from 'react'
import { useState } from "react";
import QueueForm from "./components/QueueForm";

export default function App() {
  const [queue,setQueue] = useState([]);
   const addToQueue =(customer)=>{
     //add data to queue
   }
   const upadteStatus =(id, newStatus)=>{
         //change data in queue
   }
   const removeFromeQueue =(id, newStatus)=>{
        // remove data from the queue
   }
  return (
    <div className="app">
      <header>
     <h1>Queue-Management-Sytem</h1> 
        <p>Manage your customers efficiently </p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue}/>
        <h1>
          Queue Display
        </h1>
      </main>
    </div>
  )
}
