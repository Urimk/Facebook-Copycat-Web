import React from "react";
import { Navigate, useLocation, useNavigate} from "react-router-dom";
import PostItem from "../postItem/PostItem";
import { ReactComponent as LogoutBtn } from '../../postactions/logout-2-svgrepo-com.svg'
import { ReactComponent as NightModeBtn } from '../../postactions/night-svgrepo-com.svg'
import './Feed.css'
import SubmitPost from "../submitPost/SubmitPost";
import defaultPfp from '../../postactions/profile-picture-svgrepo-com.svg'


const Feed = ({ posts, addPost, removePost, editPost, removeComment, addComment, editComment, nightMode, changeNightMode}) => {
    const { state } = useLocation();
    const connectedUser = state ? state.user: null;
    const navigate = useNavigate();

    const loadPosts = (post, index) => {
        return <PostItem post={post} removePost={removePost} editPost={editPost} removeComment={removeComment} addComment={addComment} connectedUser={connectedUser} editComment={editComment} nightMode={nightMode} key={index} />
    }

    const toggleNightMode = () => {
        changeNightMode(!nightMode);
    }

    if (connectedUser != null) {
        console.log(connectedUser)
        return (<div className="feed" style={{background: nightMode ? '#0060df' : ''}}>
            <div className="logo" style={{color: nightMode ? '#000' : ''}}>Facebook</div>
            <div className="userHeader">
                <img className="pfp-image" src={connectedUser.userPfp != '' ? connectedUser.userPfp: defaultPfp} />
                <SubmitPost className="submitPost" addPost={addPost} connectedUser={connectedUser} nightMode={nightMode}/>
            </div>
            <div className="topRightButtons">
                <LogoutBtn className="logoutBtn" onClick={() => navigate("/login")}/>
                <NightModeBtn className="nightModeBtn" onClick={toggleNightMode}/>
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