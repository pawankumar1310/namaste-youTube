import { Provider } from "react-redux"
import Head from "./components/Head"
import store from "./utils/store"
import { Outlet } from "react-router-dom"
import Sidebar from "./components/Sidebar"


function App() {
  return (
    <>
      <Provider store={store}>
        <div>
          <Head /> 
          <Outlet/>
        </div>
      </Provider>
    </>
  )
}

export default App
