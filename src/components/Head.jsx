import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Head = () => {

    const dispatch = useDispatch();
    const hamburgerMenuClick = ()=>{
        dispatch(toggleMenu());
    }

    return (
        <>
            <div className="flex justify-between p-3  shadow-lg">
                <div className="flex">
                    <img 
                    onClick={hamburgerMenuClick}
                    alt="hamburger"
                        className="h-6 cursor-pointer"
                        src="./src/assets/hamburger.png"
                    />
                    <img 
                        className="h-10 mx-6 -mt-2 cursor-pointer"
                    alt="youtube-logo"
                         src="./src/assets/youtube.png"
                    />
                </div>
                <div className="flex flex-1 justify-center h-8">
                    <input type="text" className="border w-1/2 rounded-l-full" />
                    <img alt="search-icon"
                    className="border rounded-r-full px-4 py-1 bg-gray-200 cursor-pointer"
                    src="./src/assets/search.png"
                    />
                </div>
                <div className="">
                    <img alt="user-icon"
                    className="h-8 cursor-pointer"
                        src="./src/assets/user.png"
                    />
                </div>
            </div>
        </>
    )
}

export default Head;