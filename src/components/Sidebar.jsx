import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
    const isMenuOpen = useSelector(store => store.app.isMenuOpen);

    // Early return
    if (!isMenuOpen) return null;
    return (
        <>
            <div className="p-4 shadow-lg w-48 h-full">
                <ul>
                    <li className="font-bold hover:bg-gray-300 rounded-lg pl-5 py-1 cursor-pointer">
                        <Link to={"/"}>
                            Home
                        </Link>
                    </li>
                    <li className="font-bold hover:bg-gray-300 rounded-lg pl-5 py-1 cursor-pointer">
                        <Link to={"/demo"}>
                            Demo
                        </Link>
                    </li>
                    <li className="pl-5">Shorts</li>
                    <li className="pl-5">Videos</li>
                    <li className="pl-5">Live</li>
                </ul>
                <h1 className="font-bold pt-5">Subscriptions</h1>
                <ul>
                    <li className="pl-5">Music</li>
                    <li className="pl-5">Sports</li>
                    <li className="pl-5">Gaming</li>
                    <li className="pl-5">Movies</li>
                </ul>
                <h1 className="font-bold pt-5">Subscriptions</h1>
                <ul>
                    <li className="pl-5">Music</li>
                    <li className="pl-5">Sports</li>
                    <li className="pl-5">Gaming</li>
                    <li className="pl-5">Movies</li>
                </ul>
                <h1 className="font-bold pt-5">Subscriptions</h1>
                <ul>
                    <li className="pl-5">Music</li>
                    <li className="pl-5">Sports</li>
                    <li className="pl-5">Gaming</li>
                    <li className="pl-5">Movies</li>
                </ul>
            </div>
        </>
    )
}

export default Sidebar;