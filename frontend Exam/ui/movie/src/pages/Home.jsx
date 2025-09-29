import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import MovieCard from '../components/MovieCard'

const Home = () => {

    const [movieDetails,setMovieDetails] = useState()
    const [reviewDetails,setReviewDetails] = useState()

    useEffect(()=>{
        const fetchData = async()=>{
            const res = await fetch('/api/user/listMovie',{
                method:'GET',
                credentials:'include',
                headers:{
                    'Content-Type':'application/json'
                }
            })
            if(!res.ok){
                console.log(res);
                throw new Error('cant fetch data')
                
            }
            const data = await res.json()
            console.log(data);
            setMovieDetails(data)
        }

        const fetchReview = async()=>{
            const res = await fetch('/api/user/showReview',{
                method:'GET',
                credentials:'include',
                headers:{
                    'Content-Type':'application/json'
                }
            })
            if(!res.ok){
                console.log(res);
                throw new Error('cant fetch data')
                
            }
            const data = await res.json()
            console.log(data);
            setReviewDetails(data)
        }
        fetchData()
        fetchReview()
    },[])
  return (
    <div className='p-5'>
        <MovieCard movieDetails={movieDetails} reviewDetails={reviewDetails}/>
    </div>
  )
}

export default Home