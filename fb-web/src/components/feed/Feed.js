import React from "react";
import { useLocation } from "react-router-dom";
import PostItem from "../postItem/PostItem";
import { ReactComponent as LogoutBtn } from '../../postactions/logout-2-svgrepo-com.svg'
import { ReactComponent as NightModeBtn } from '../../postactions/night-svgrepo-com.svg'
import './Feed.css'
import SubmitPost from "../submitPost/SubmitPost";



const Feed = ({posts, addPost, removePost, editPost, removeComment, addComment}) => {
    const { state } = useLocation();
    const username = state ? state.username : null;

const loadPosts = (post, index) => {
    return <PostItem post={post} removePost={removePost} removeComment={removeComment} addComment={addComment} key={index}/>
}

    if (username) {
        return (<div className="feed">
            <div className="username">{username}</div>
            <div className="logo">Facebook</div>
            <SubmitPost className="submitPost" addPost={addPost}/>
            <image className="pfp-image" src='../../pfp1.png'/>
            <div className="topRightButtons">
                <LogoutBtn className="logoutBtn"/>
                <NightModeBtn className="nightModeBtn"/>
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