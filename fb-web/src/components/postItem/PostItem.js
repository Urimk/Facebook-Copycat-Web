import React, { useState } from "react";
import './PostItem.css'
import { ReactComponent as LikeBtn } from '../../postactions/like-svgrepo-com.svg'
import { ReactComponent as ShareBtn } from '../../postactions/share-svgrepo-com.svg'
import { ReactComponent as RemoveBtn } from '../../postactions/trash-xmark-alt-svgrepo-com.svg'
import { ReactComponent as EditBtn } from '../../postactions/edit-svgrepo-com.svg'
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'
import CommentItem from '../commentItem/CommentItem'
import SubmitComment from '../submitComment/SubmitComment'


const loadComments = (comment, postId, removeComment, editComment, index) => {
    return <CommentItem comment={comment} postId={postId} removeComment={removeComment} editComment={editComment} key={index} />
}

const incLikes = (post, editPost) => {
    post.likes++;
    editPost(post);
}

const incShares = (post, editPost) => {
    post.shares++;
    editPost(post)
}



const PostItem = ({ post, removePost, editPost, removeComment, addComment, connectedUser, editComment}) => {
    const [isEditing, setIsEditing] = useState(false)
    const [content, setContent] = useState(post.content)
    const handleTextAreaChange = (e) => {
        setContent(e.target.value)
    }

    const saveEditedPost = () => {
        post.content = content;
        post.edited = true;
        editPost(post)
        setIsEditing(false)
    }

    const postId = post.postId;
    return (
        <div className="post">
            <div>
                <div className="date">
                    {post.time.day + "/" + "" + post.time.month + "/" + post.time.year}
                </div>
                <EditBtn className="postAction editBtn button" onClick={() => { setIsEditing(true) }} />
                <RemoveBtn className="postAction removeBtn button"
                    onClick={() => removePost(post.postId)} />
                <div>{post.authorName}</div>
                <div>author pfp</div>
            </div>
            <div className="postContent">
                <image src={post.img}></image>
                {isEditing ? (<div><textarea className="editTextArea" value={content} onChange={handleTextAreaChange}></textarea>
                    <EnterBtn className="submitEditButton" onClick={saveEditedPost} />
                </div>)
                    : (<div className="postString">{content}</div>)}
                <div className="likeShareContainer">
                    <LikeBtn className="likeBtn button" onClick={() => incLikes(post, editPost)} />
                    <div className="likesCount">{post.likes}</div>
                    <ShareBtn className="shareBtn button" onClick={() => incShares(post, editPost)} />
                    <div className="sharesCount">{post.shares}</div>
                </div>
            </div>

            <div className="comments">
                {
                    post.comments.map((comment, index) => {
                        return loadComments(comment, postId, removeComment,editComment, index);
                    })}
            </div>
            <SubmitComment addComment={addComment} postId={postId} connectedUser={connectedUser} />

        </div>
    );
}

export default PostItem;