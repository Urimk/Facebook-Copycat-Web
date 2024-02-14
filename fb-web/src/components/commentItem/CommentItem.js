import React from "react";
import './CommentItem.css'
import { ReactComponent as RemoveBtn } from '../../postactions/trash-xmark-alt-svgrepo-com.svg'
import { ReactComponent as EditBtn } from '../../postactions/edit-svgrepo-com.svg'

const CommentItem = ({ comment, postId, removeComment }) => {
    return (
        <div className="comment">
            <div>
                <div className="date">{comment.time.year}</div>
                <EditBtn className="commentAction editBtn button" />
                <RemoveBtn className="commentAction removeBtn button"
                    onClick={() => removeComment(comment.commentId, postId)} />
                <div className="authorInfo">
                    <div>author pfp</div>
                    <div>{comment.authorName}</div>
                </div>
            </div>
            <div className="commentContent">
                <div className="commentString">{comment.content}</div>
            </div>

        </div>
    );
}

export default CommentItem;