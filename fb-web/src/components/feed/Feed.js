import React, { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import PostItem from "../postItem/PostItem";
import FriendRequests from "../friendsRequests/FriendsRequests";
import { ReactComponent as LogoutBtn } from '../../postactions/logout-2-svgrepo-com.svg'
import { ReactComponent as NightModeBtn } from '../../postactions/night-svgrepo-com.svg'
import './Feed.css'
import SubmitPost from "../submitPost/SubmitPost";
import defaultPfp from '../../postactions/profile-picture-svgrepo-com.svg'
import { ReactComponent as AddFriendButton } from '../../postactions/add-friend-svgrepo-com.svg'
import { ReactComponent as EditUserButton } from '../../postactions/edit-user-left-8-svgrepo-com.svg'
import { ReactComponent as FriendsButton } from '../../postactions/people-nearby-svgrepo-com.svg'
import { DBContext } from "../DBMethods/DBMethods";


const Feed = () => {
    var { wallId } = useParams();
    const { nightMode, changeNightMode } = useContext(DBContext);
    const posts = useContext(DBContext).postsList;
    const { state } = useLocation();
    const connectedUser = state ? state.user : null;
    const [loggedUserInfo, setLoggedUserInfo] = useState(null)
    const navigate = useNavigate();
    const fetchUsersPosts = useContext(DBContext).fetchUsersPosts;
    const fetchPosts = useContext(DBContext).fetchPosts;
    const getUser = useContext(DBContext).getUser;
    const addFriend = useContext(DBContext).addFriend;
    const getFriends = useContext(DBContext).getFriends;
    const pfpRef = useRef(null);
    const username = useRef(null);
    const addFriendBtn = useRef(null);
    const [showRequests, setShowRequest] = useState(false)
    const [isFriends, setIsFriends] = useState(false);

    const getFeedPosts = () => {
        if (wallId) {
            //current page is someone's wall
            fetchUsersPosts(wallId);
        }
        else {
            //current page is main feed
            fetchPosts();
        }
    }

    const getLoggedUserInfo = async () => {
        const user = await getUser(connectedUser.userId)
        setLoggedUserInfo(user);
    }

    const loadPosts = (post, index) => {
        return <PostItem post={post} connectedUser={connectedUser} key={index} />
    }

    const toggleNightMode = () => {
        changeNightMode(!nightMode);
    }

    const setPfp = async () => {
        // get pfp or wall user if we're viewing a wall, if not get of connected user
        const userId = wallId ? wallId : connectedUser.userId;
        const user = await getUser(userId);
        if (pfpRef.current) {
            pfpRef.current.src = user.userPfp;
        }
        if (username.current) {
            username.current.textContent = user.userNick;
        }
    }
    useEffect(() => {
        getLoggedUserInfo();
    }, []);
    setPfp();
    useEffect(() => {
        getFeedPosts();
        getFriends(connectedUser.userId)
            .then((friends) => {
                if (friends) {
                    //check if connected user is friend of wall user
                    if (wallId) {
                        const areFriends = friends.some(friend => friend.userId == wallId);
                        setIsFriends(areFriends || wallId == connectedUser.userId);
                    }
                    else {
                        setIsFriends(true);
                    }
                }
            })

    }, [wallId]);


    if (connectedUser != null) {
        return (<div className="feed" style={{ background: nightMode ? '#0060df' : '' }}>
            { showRequests && (
            <FriendRequests connectedUser={connectedUser}/>)}
            <div className="logo" style={{ color: nightMode ? '#000' : '', cursor: 'pointer' }} onClick={ () => {navigate("/feed", { state: { user: connectedUser } })}}>Facebook</div>
            <div className="userHeader">
                <img ref={pfpRef} className="pfp-image" src={connectedUser.userPfp != '' ? connectedUser.userPfp : defaultPfp} />
                {!wallId ?
                    // if regular feed
                    (<SubmitPost className="submitPost" connectedUser={loggedUserInfo} />)
                    :
                    // if user wall
                    (<div><div ref={username} /><AddFriendButton ref={addFriendBtn} className="submitButton button" onClick={() => addFriend(wallId).then(() => {
                        addFriendBtn.current.style.fill = 'green';
                        addFriendBtn.current.style.backgroundColor = 'gray'
                    })} /></div>)
                }
            </div>
            <div className="topRightButtons">
                <LogoutBtn className="logoutBtn" onClick={() => navigate("/login")} />
                <NightModeBtn className="nightModeBtn" onClick={toggleNightMode} />
                <EditUserButton className='editUserBtn' onClick={() => {navigate("/editUser", { state: { user: connectedUser } })}} />
                <FriendsButton className='friendsBtn' onClick={() => {setShowRequest(!showRequests); console.log("HELLO??")}}/>
            </div>
            {isFriends ? (<div className="posts">
                {
                    posts.map((post, index) => {
                        return loadPosts(post, index);
                    })}
            </div>) : <div />}

        </div>)
    }
    else {
        return <div>UNAUTHORIZED ATTEMPT!</div>
    }
};

export default Feed;