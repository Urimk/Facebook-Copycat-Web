import React, { useState } from "react";
import './CommentItem.css'
import { ReactComponent as RemoveBtn } from '../../postactions/trash-xmark-alt-svgrepo-com.svg'
import { ReactComponent as EditBtn } from '../../postactions/edit-svgrepo-com.svg'
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'

const CommentItem = ({ comment, postId, removeComment, editComment}) => {
    const [isEditing, setIsEditing] = useState(false)
    const [content, setContent] = useState(comment.content)
    const handleTextAreaChange = (e) => {
        setContent(e.target.value)
    }

    const saveEditedComment = () => {
        comment.content = content;
        comment.edited = true;
        editComment(comment, postId)
        setIsEditing(false)
    }

    return (
        <div className="comment">
            <div>
                <div className="date">
                    {comment.time.day + "/" + "" + comment.time.month + "/" + comment.time.year}</div>
                <EditBtn className="commentAction editBtn button" onClick={() => setIsEditing(true)}/>
                <RemoveBtn className="commentAction removeBtn button"
                    onClick={() => removeComment(comment.commentId, postId)} />
                <div className="authorInfo">
                    <div>author pfp</div>
                    <div>{comment.authorName}</div>
                </div>
            </div>
            <div className="commentContent">
                {isEditing ? (<div><textarea className="editTextArea" value={content} onChange={handleTextAreaChange}></textarea>
                    <EnterBtn className="submitEditButton" onClick={saveEditedComment} />
                </div>)
                    : (<div className="commentString">{content}</div>)}
            </div>

        </div>
    );
}

export default CommentItem;