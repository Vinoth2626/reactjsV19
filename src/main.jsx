import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './login.jsx'
import Home from './home.jsx'
import Counter from './counter.jsx'
import NotFound from './NotFound.jsx'
import Post from './post.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: "/login",
    element: <Login />,
    },
   {
    path:"/Counter",
    element: <Counter/>,
   },
   {
    path: '/Post/:id',
    element: <Post/>
   },
  {
    path: "*",
    element: <NotFound />,
    errorElement: <NotFound />,
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
     </StrictMode>,
)

//npm install react-router-dom
