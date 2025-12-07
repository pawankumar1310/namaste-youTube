import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";
import Sidebar from "./Sidebar";

const WatchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    console.log(searchParams.get("v"));
    const dispatch = useDispatch();
    useEffect(() => {
         window.scrollTo(0, 0); //Scroll to top when component mounts
        dispatch(closeMenu());
    }, []);

    const isMenuOpen = useSelector(store => store.app.isMenuOpen);
    console.log(isMenuOpen);
    return (
        <>
        
        <div className="flex flex-col w-full">
            <div className="px-2 flex w-full">
                <Sidebar/>
                <div className="w-full">
                    <iframe
                        className={isMenuOpen ? "px-2 my-2" : ""}
                        width={isMenuOpen ? "860" : "1000"}
                        height="420"
                        allow='autoplay'
                        src={"https://www.youtube.com/embed/" + searchParams.get("v") +"?autoplay=1"}
                        allowFullScreen>
                    </iframe>
                </div>
                <div className="w-full">
                    <LiveChat/>
                </div>
            </div>
            <CommentsContainer />
        </div>
        </>
    )
}

export default WatchPage;