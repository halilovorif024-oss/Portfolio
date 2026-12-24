import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx'
import Contact from './pages/Contact.jsx'
import Design from './pages/Design.jsx'
import NotFound from './pages/NotFound.jsx'

import {
  createHashRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home.jsx';

const router = createHashRouter([
  {
    path: "/",
    element: <App/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/about",
        element:<About/>
      },
      {
        path:"/projects",
        element:<Projects/>
      },
      {
        path:"/design",
        element:<Design/>
      },
      {
        path:"/design/:section",
        element:<Design/>
      },
      {
        path:"/contact",
        element:<Contact/>
      },
      {
        path:"*",
        element:<NotFound/>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <RouterProvider router={router} />
  </StrictMode>,
)
