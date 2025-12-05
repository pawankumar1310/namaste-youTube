import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constants";
import searchSuggestions from "../utils/searchIphone";
import { cacheResults } from "../utils/searchSlice";

const Head = () => {

    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestion, setShowSuggestion] = useState(false);

    const searchCache = useSelector((store) => store.search);
    const dispatch = useDispatch();
    useEffect(() => {
        //API Call
        // make an api call after every key press
        // but if the difference between 2 api calls is 200ms then decline the api call.

        const timer = setTimeout(() => {
            if(searchCache[searchQuery])
            {
                setSuggestions(searchCache[searchQuery]);
            }
            else
            {
                getSearchSuggetion();
            }
            
        }, 200);
        return () => {
            clearTimeout(timer);
        };
    }, [searchQuery]);

    /*
    key press - i
        render the component
        useEffect()
        start timer => make api call after 200ms

    key press - ip
        destroy the component (useEffect return method)
        re-render the component 
        useEffect()
        start timer => make api call after 200ms 

        setTimeOut(200ms) => make an api call.
    */
    const getSearchSuggetion = async () => {
        // const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
        // const json = await data.json();
        // setSuggestions(json[1]);

        if (searchQuery.trim() === "") {
            setSuggestions([]);
            return;
        }

        const results = searchSuggestions.suggestions.filter((item) =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
        );

        setSuggestions(results);

        //update cache
        dispatch(cacheResults({
            [searchQuery] : results
        }));
    }

    
    const hamburgerMenuClick = () => {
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
                    <Link to={"/"}>
                        <img
                            className="h-10 mx-6 -mt-2 cursor-pointer"
                            alt="youtube-logo"
                            src="./src/assets/youtube.png"
                        />
                    </Link>
                </div>
                <div className="flex flex-1 justify-center">
                    <div className="flex flex-1 justify-center h-8">
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={()=> setShowSuggestion(true)}
                            onBlur={()=> setShowSuggestion(false)}
                            type="text"
                            className="border w-1/2 rounded-l-full px-4" />
                        <img alt="search-icon"
                            className="border rounded-r-full px-4 py-1 bg-gray-200 cursor-pointer"
                            src="./src/assets/search.png"
                        />
                    </div>
                    {showSuggestion && <div className="absolute bg-white py-2 px-5 w-[41rem] shadow-lg rounded-lg mt-8 border border-gray-300">
                        <ul>
                            {suggestions.map((item, index) => <li key={index} className="hover:bg-gray-200">🔍 {item}</li>)}
                            
                        </ul>
                    </div>}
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