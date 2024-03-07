import React, { useState, useContext } from "react";
import './CommentItem.css'
import { ReactComponent as RemoveBtn } from '../../postactions/trash-xmark-alt-svgrepo-com.svg'
import { ReactComponent as EditBtn } from '../../postactions/edit-svgrepo-com.svg'
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'
import defaultPfp from '../../postactions/profile-picture-svgrepo-com.svg'
import { DBContext } from "../DBMethods/DBMethods";
import UserPage from '../userPage/UserPage'; // Import UserPage component

const CommentItem = ({ comment, postId }) => {
    const { removeComment, editComment, nightMode } = useContext(DBContext);
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState(comment.content);
    const [showUserPage, setShowUserPage] = useState(false); // State to control UserPage visibility

    const handleTextAreaChange = (e) => {
        setContent(e.target.value);
    }

    const saveEditedComment = () => {
        comment.content = content;
        comment.edited = true;
        editComment(comment, postId)
        setIsEditing(false);
    }

    const handleUserClick = () => {
        setShowUserPage(true);
    }

    return (
        <div className="comment" style={{ background: nightMode ? '#0875af' : '' }}>
            <div className="commentHeader">
                <div className="date" style={{ color: nightMode ? '#FFF' : '' }}>
                    {comment.time.day + "/" + "" + comment.time.month + "/" + comment.time.year}</div>
                <EditBtn className="commentAction editBtn button" onClick={() => setIsEditing(true)} />
                <RemoveBtn className="commentAction removeBtn button"
                    onClick={() => removeComment(comment.commentId, postId)} />
                <div className="commentAuthorInfo" onClick={handleUserClick} style={{ cursor: 'pointer' }}>
                    <img className="commenterPfp" src={comment.authorPfp !== "" ? comment.authorPfp : defaultPfp} alt="Profile" />
                    <div className="authorName">{comment.authorName}</div>
                </div>
            </div>
            <div className="commentContent" style={{ background: nightMode ? '#0875af' : '' }}>
                {isEditing ? (<div><textarea className="editTextArea" value={content} onChange={handleTextAreaChange}></textarea>
                    <EnterBtn className="submitEditButton" onClick={saveEditedComment} />
                </div>)
                    : (<div className="commentString" style={{ color: nightMode ? '#FFF' : '' }}>{content}</div>)}
            </div>

            {/* UserPage component */}
            {showUserPage && (
                <UserPage
                    userId={comment.authorId}
                    onClose={() => setShowUserPage(false)}
                />
            )}
        </div>
    );
}

export default CommentItem;
