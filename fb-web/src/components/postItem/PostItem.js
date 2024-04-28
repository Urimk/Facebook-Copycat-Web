import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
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
import { DBContext } from "../DBMethods/DBMethods";


const loadComments = (comment, post, index) => {
    return <CommentItem comment={comment} post={post} key={comment.commentId} />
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
    const [isEditing, setIsEditing] = useState(false)
    const [content, setContent] = useState(post.content)
    const [isOverlayVisible, setOverlayVisible] = useState(false);
    const navigate = useNavigate()

    const showOverlay = () => {
        setOverlayVisible(true);
    };

    const hideOverlay = () => {
        setOverlayVisible(false);
    };

    const copyPostLink = () => {

    }


    const handleTextAreaChange = (e) => {
        setContent(e.target.value)
    }

    const saveEditedPost = async () => {
        const oldContent = post.content;
        post.content = content;
        //post.edited = true;
        const status = await editPost(post)
        if (!status) {
            post.content = oldContent;
            setContent(oldContent);
        }
        setIsEditing(false)
    }

    const postId = post.postId;
    return (
        <div className="post" style={{ backgroundColor: nightMode ? '#0875af' : '' }}>
            <div>
                <div className="date" style={{ color: nightMode ? '#FFF' : '' }}>
                    {post.postTime}
                </div>
                <div style={{ display: connectedUser.userId === post.authorId ? 'block' : 'none'}}>
                <EditBtn className="postAction editBtn button" onClick={() => { setIsEditing(true) }} />
                <RemoveBtn className="postAction removeBtn button"
                    onClick={() => removePost(post)} />
                    </div>
                <div onClick={() => navigate('/feed/' + post.authorId, { state: { user: connectedUser } })}>
                    <img className="posterPfp" src={post.authorPfp != "" ? post.authorPfp : defaultPfp} />
                    <div className="authorInfo">{post.authorName}</div>
                </div>
            </div>
            <div className="postContent" style={{ background: nightMode ? '#0875af' : '' }}>
                {post.img != "" ? (<img className="postImage" src={post.img} />) : null}
                {isEditing ? (<div><textarea className="editTextArea" value={content} onChange={handleTextAreaChange}></textarea>
                    <EnterBtn className="submitEditButton" onClick={saveEditedPost} />
                </div>)
                    : (<div className="postString" style={{ color: nightMode ? '#FFF' : '' }}>{content}</div>)}
                <div className="likeShareContainer">
                    <LikeBtn className="likeBtn button" onClick={() => incLikes(post, editPost)} />
                    <div className="likesCount">{post.likes}</div>
                    <ShareBtn className="shareBtn button" onClick={() => { incShares(post, editPost); showOverlay() }} />
                    <div className="sharesCount">{post.shares}</div>
                </div>
                {isOverlayVisible && (
                    <div className="overlay">
                        <CopyBtn className="copyBtn button" onClick={copyPostLink} />
                        <CloseBtn className="closeBtn button" onClick={hideOverlay} />
                    </div>
                )}
            </div>

            <div className="comments">
                {
                    post.comments.map((comment, index) => {
                        return loadComments(comment, post, removeComment, editComment, nightMode, index);
                    })}
            </div>
            <SubmitComment post={post} connectedUser={connectedUser} />

        </div>
    );
}

export default PostItem;