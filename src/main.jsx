import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Body from './components/Body.jsx'
import MainContainer from './components/MainContainer.jsx'
import WatchPage from './components/WatchPage.jsx'
import Demo from './components/Demo.jsx'
import Demo2 from './components/Demo2.jsx'

const appRounter = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/watch",
                element: <WatchPage />
            },
            {
                path:"/demo",
                element:<div className='flex'>
                <Demo/>
                <Demo2/>
                </div>
            }
        ]
    }
]);

createRoot(document.getElementById('root')).render(
    <>
        <RouterProvider router={appRounter} />
    </>
)
