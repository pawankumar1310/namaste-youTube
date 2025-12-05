import { commentsData } from "../utils/commentsData";
import CommentList from "./CommentList";

const CommentsContainer = ()=>{
    return(
        <>
        <div className="m-2 p-2 w-5xl">
            <p className="font-bold">Comments : </p>
            <CommentList comments={commentsData}/>
        </div>
        </>
    )
}

export default CommentsContainer;