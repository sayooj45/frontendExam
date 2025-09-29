import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AddMovie = () => {

    const [movieName,setMoviewName] = useState()
    const [language,setLanguage] = useState()
    const [category,setCategory] = useState()
    const [year,setYear] = useState()
    const navigate = useNavigate()
    const submitData = async(e)=>{
        e.preventDefault()
        const res = await fetch('/api/user/addMovie',{
            method:'POST',
            credentials:'include',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({MovieName:movieName ,Language:language ,Year:year ,Category:category })
        })
        if(!res.ok){
            console.log(res);
            throw new Error('cant submit data')
            
        }
        const data = await res.json()
        console.log(data);
        navigate('/')
    }
  return (
    <div className=''>
        <div className='w-[400px] border p-3 m-auto'>
            <form action="" onSubmit={submitData}>
                <div className='flex justify-between p-2'>
                    <label htmlFor="">Movie Name :</label>
                    <input type="text" className='border-b' onChange={(e)=>{setMoviewName(e.target.value)}} required/>
                </div>
                <div className='flex justify-between p-2'>
                    <label htmlFor="">Language :</label>
                    <input type="text" className='border-b'onChange={(e)=>{setLanguage(e.target.value)}} required/>
                </div>
                <div className='flex justify-between p-2'>
                    <label htmlFor="">Category :</label>
                    <input type="text" className='border-b'onChange={(e)=>{setCategory(e.target.value)}} required/>
                </div>
                <div className='flex justify-between p-2'>
                    <label htmlFor="">Year :</label>
                    <input type="text" className='border-b'onChange={(e)=>{setYear(e.target.value)}} required/>
                </div>
                <div className='flex justify-center p-2'>
                    <button className='bg-blue-300 p-2 rounded-lg'>Submit</button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default AddMovie