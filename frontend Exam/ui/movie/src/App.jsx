import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './App.css'
import AddMovie from './pages/AddMovie'
import Home from './pages/Home'
import MainLayout from './layout/MainLayout'
import AddReview from './pages/AddReview'

function App() {

  const router = createBrowserRouter([
    // {
    //   path:'/',
    //   element: <Home to='/home' replace/> 
    // },
    // {
    //   path:'/addMovie',
    //   element:<AddMovie />
    // }
    {
      element:<MainLayout/>,
      children:[
        {
      path:'/',
      element: <Home to='/home' replace/> 
    },
    {
      path:'/addMovie',
      element:<AddMovie />
    },
    {
      path:'/addReview/:MovieName',
      element:<AddReview/>
    }
      ]
    }

  ])

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
