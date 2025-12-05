import Comments from "./Comments";

const CommentList = ({ comments }) => {
    return (
        <>
            <div className="">
                {comments.map((comment, index) => (
                    <div>
                        <Comments key={index} data={comment} />
                        <div className="pl-5 ml-5">
                            <CommentList comments={comment.replies}/>
                        </div>
                    </div>

                ))}
            </div>
        </>
    )
}

export default CommentList;