import React from "react";
import { useLocation } from "react-router-dom";
import PostItem from "../postItem/PostItem";
import { ReactComponent as LogoutBtn } from '../../postactions/logout-2-svgrepo-com.svg'
import { ReactComponent as NightModeBtn } from '../../postactions/night-svgrepo-com.svg'
import './Feed.css'
import SubmitPost from "../submitPost/SubmitPost";
import pfpimage from "../../static-posters-pfps/pfp1.png"



const Feed = ({ posts, addPost, removePost, editPost, removeComment, addComment, editComment}) => {
    const { state } = useLocation();
    const connectedUser = state ? state.user: null;

    const loadPosts = (post, index) => {
        return <PostItem post={post} removePost={removePost} editPost={editPost} removeComment={removeComment} addComment={addComment} connectedUser={connectedUser} editComment={editComment} key={index} />
    }

    if (connectedUser != null) {
        console.log(connectedUser)
        return (<div className="feed">
            <div className="logo">Facebook</div>
            <div className="userHeader">
                <img className="pfp-image" src={pfpimage} />
                <SubmitPost className="submitPost" addPost={addPost} connectedUser={connectedUser}/>
            </div>
            <div className="topRightButtons">
                <LogoutBtn className="logoutBtn" />
                <NightModeBtn className="nightModeBtn" />
            </div>
            <div className="posts">
                {
                    posts.map((post, index) => {
                        return loadPosts(post, index);
                    })}
            </div>

        </div>)
    }
    else {
        return <div>UNAUTHORIZED ATTEMPT!</div>
    }
};

export default Feed;