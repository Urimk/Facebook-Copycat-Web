import React, { useState, useContext } from "react";
import './PostItem.css'
import { ReactComponent as LikeBtn } from '../../postactions/like-svgrepo-com.svg'
import { ReactComponent as ShareBtn } from '../../postactions/share-svgrepo-com.svg'
import { ReactComponent as RemoveBtn } from '../../postactions/trash-xmark-alt-svgrepo-com.svg'
import { ReactComponent as EditBtn } from '../../postactions/edit-svgrepo-com.svg'
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'
import { ReactComponent as CopyBtn } from '../../postactions/copy-svgrepo-com.svg'
import { ReactComponent as CloseBtn } from '../../postactions/close-ellipse-svgrepo-com.svg'
import defaultPfp from '../../postactions/profile-picture-svgrepo-com.svg'
import CommentItem from '../commentItem/CommentItem'
import SubmitComment from '../submitComment/SubmitComment'
import UserPage from '../userPage/UserPage';
import { DBContext } from "../DBMethods/DBMethods";

const loadComments = (comment, postId, index) => {
    return <CommentItem comment={comment} postId={postId} key={comment.commentId} />
}

const incLikes = (post, editPost) => {
    post.likes++;
    editPost(post);
}

const incShares = (post, editPost) => {
    post.shares++;
    editPost(post)
}

const PostItem = ({ post, connectedUser }) => {
    const { removePost, editPost, removeComment, editComment, nightMode } = useContext(DBContext);
    const [isEditing, setIsEditing] = useState(false);
    const [content, setContent] = useState(post.content);
    const [showUserPage, setShowUserPage] = useState(false);

    const handleTextAreaChange = (e) => {
        setContent(e.target.value);
    }

    const saveEditedPost = () => {
        post.content = content;
        post.edited = true;
        editPost(post);
        setIsEditing(false);
    }

    const handleUserClick = () => {
        setShowUserPage(true);
    };

    const postId = post.postId;

    return (
        <div className="post" style={{ backgroundColor: nightMode ? '#0875af' : '' }}>
            <div>
                <div className="date" style={{ color: nightMode ? '#FFF' : '' }}>
                    {post.time.day + "/" + "" + post.time.month + "/" + post.time.year}
                </div>
                <EditBtn className="postAction editBtn button" onClick={() => { setIsEditing(true) }} />
                <RemoveBtn className="postAction removeBtn button" onClick={() => removePost(post.postId)} />
                <div className="user-info-container">
                    <img
                        className="posterPfp"
                        src={post.authorPfp !== "" ? post.authorPfp : defaultPfp}
                        alt="User"
                        onClick={handleUserClick}
                    />
                    <div className="authorInfo" onClick={handleUserClick}>
                        {post.authorName}
                    </div>
                </div>
            </div>
            <div className="postContent" style={{ background: nightMode ? '#0875af' : '' }}>
                {post.img !== "" ? (<img className="postImage" src={post.img} alt="Post" />) : null}
                {isEditing ? (
                    <div>
                        <textarea className="editTextArea" value={content} onChange={handleTextAreaChange}></textarea>
                        <EnterBtn className="submitEditButton" onClick={saveEditedPost} />
                    </div>
                ) : (
                    <div className="postString" style={{ color: nightMode ? '#FFF' : '' }}>{content}</div>
                )}
                <div className="likeShareContainer">
                    <LikeBtn className="likeBtn button" onClick={() => incLikes(post, editPost)} />
                    <div className="likesCount">{post.likes}</div>
                    <ShareBtn className="shareBtn button" onClick={() => incShares(post, editPost)} />
                    <div className="sharesCount">{post.shares}</div>
                </div>
            </div>
            <div className="comments">
                {post.comments.map((comment, index) => {
                    return loadComments(comment, postId, removeComment, editComment, nightMode, index);
                })}
            </div>
            {/* UserPage component */}
            {showUserPage && (
                <UserPage
                    userId={post.authorId}
                    onClose={() => setShowUserPage(false)}
                    // Add other necessary props for your UserPage component
                />
            )}
        </div>
    );
}

export default PostItem;

