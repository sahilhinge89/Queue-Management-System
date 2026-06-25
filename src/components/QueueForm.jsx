import React, { useState } from 'react'
import { use } from 'react'
import {FaUserPlus} from "react-icons/fa"

export default function QueueForm({onAdd}) {
    const[name,setName] =useState("");
    const[service,setService] =useState("");

    const handleSubmit =(e) =>{
        e.preventDefault()
        //validation
        if(!name.trim()||!service.trim()) return
        onAdd({name, service})
        setName('')
        setService('')
    }
    

  return (
    <div>
      <form className='queue-form' onSubmit={handleSubmit}>
        <h2>Add to Queue</h2>
        <div className= "form-group">
            <input type="text" placeholder='Customer'value={name}
            onChange={(e)=> setName(e.target.value)}/>

        </div>
        <div className="form-group">
            <select value ={service} onChange={(e) => setService(e.target.value)}>
                <option value="">Select Service</option>
                <option value="payment">payment</option>
                <option value="consultation">consultation</option>
                <option value="support">support</option>
            </select>
            <button type='submit'>
               <FaUserPlus>Add Customer</FaUserPlus> 
                </button>
        </div>
      </form>
    </div>
  )
}
