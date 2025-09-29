import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const AddReview = () => {
    const {MovieName} = useParams()
    console.log(MovieName);
    const [review,setReview] = useState()
    const navigate = useNavigate()

    const addReview = async()=>{
        const res = await fetch('/api/user/addReview',{
            method:'POST',
            credentials:'include',
            headers:{'Content-Type':'application/json'},
            body:JSON.stringify({MovieName:MovieName,Review:review})
        })
        if(!res.ok){
            console.log(res);
            throw new Error('cant post review')
            
        }
        const data = await res.json()
        console.log(data);
        navigate('/')
        
    }
    
  return (
          <div className='border p-3 w-[500px] m-auto'>
            <textarea name="" id="" className='border' onChange={(e)=>setReview(e.target.value)}></textarea><br />
            <button className='bg-blue-300 p-2 rounded-lg' onClick={addReview}>Add Review</button>
        </div>
  )
}

export default AddReview