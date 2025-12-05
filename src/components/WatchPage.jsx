import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";
import CommentsContainer from "./CommentsContainer";

const WatchPage = () => {
    const[searchParams, setSearchParams] = useSearchParams();
    console.log(searchParams.get("v"));
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(closeMenu());
    }, []);

    return (
        <>
            <div>
                <iframe
                    width="1020"
                    height="420"
                    src={"https://www.youtube.com/embed/" + searchParams.get("v")}
                    allowFullScreen>
                </iframe>
                 <CommentsContainer/>
            </div>
           
        </>
    )
}

export default WatchPage;