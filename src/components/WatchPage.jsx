import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";
import LiveChat from "./LiveChat";

const WatchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    console.log(searchParams.get("v"));
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(closeMenu());
    }, []);

    return (
        <div className="flex flex-col w-full">
            <div className="px-2 flex w-full">
                <div className="w-full">
                    <iframe
                        width="1000"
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
    )
}

export default WatchPage;