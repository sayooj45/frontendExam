import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const MovieCard = ({movieDetails,reviewDetails}) => {
    console.log(movieDetails,'movie');
    const [isreview,setReview] = useState(false)
    
  return (
    <>
    {
        movieDetails && 
        movieDetails.map((movie,index)=>{
             const movieReview = reviewDetails?.find((r)=>r.movieName === movie.movieName)
             return(
                <div className='w-[500px] border p-5 rounded-lg m-2' key={index}>
        <div>
            <h1 className='font-bold text-[40px] '>{movie.movieName}</h1>
            <p className='font-medium text-[24px] text-gray-400'>{movie.language}</p>
            <div className='flex justify-between '>
                <p className='font-medium text-[18px] text-gray-400'>{movie.category}</p>
            <p className='font-medium text-[18px] text-gray-400'>{movie.year}</p>
            </div>
            <p className='text-center text-[24px] '>{movieReview&& movieReview.review}</p>
        </div>
        {
            movieReview? '':(
                <div className='flex justify-end'>
            <button className='bg-blue-300 p-2 rounded-lg' ><Link to={`/addReview/${movie.movieName}`}>Add Review</Link></button>
        </div>
            )
        }
 
          

    </div>
             )
            
})
    }
    </>
  )
}

export default MovieCard