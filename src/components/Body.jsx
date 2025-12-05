import { useDispatch } from "react-redux";
import MainContainer from "./MainContainer";
import Sidebar from "./Sidebar";
import { useEffect } from "react";
import { openMenu } from "../utils/appSlice";

const Body = ()=>{
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(openMenu());
    }, []);

    return(
        <>
        <div className="flex">
            <Sidebar/>
            <MainContainer/>
        </div>
        </>
    )
}

export default Body;