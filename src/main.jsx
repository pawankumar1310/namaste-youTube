import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Body from './components/Body.jsx'
import MainContainer from './components/MainContainer.jsx'
import WatchPage from './components/WatchPage.jsx'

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
            }
        ]
    }
]);

createRoot(document.getElementById('root')).render(
    <>
        
        <RouterProvider router={appRounter} />
    </>
)
