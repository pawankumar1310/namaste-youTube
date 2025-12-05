import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router-dom";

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
                    width="1050"
                    height="450"
                    src={"https://www.youtube.com/embed/" + searchParams.get("v")}
                    allowFullScreen>
                </iframe>
            </div>
        </>
    )
}

export default WatchPage;