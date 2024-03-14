import React, { useState, useEffect, useContext } from 'react';
import { DBContext } from "../DBMethods/DBMethods";
import './FriendsRequests.css'

const FriendRequests = ({ connectedUser }) => {

    const [friendRequests, setFriendRequests] = useState([]);

    const getUser = useContext(DBContext).getUser;
    const acceptFriend= useContext(DBContext).acceptFriend;

    useEffect(() => {
        const fetchFriends = async () => {
            var friendsReqs = await getUser(connectedUser.userId)
            friendsReqs = friendsReqs.friendRequests;
            if (friendsReqs.length === 0 ) {
                return;
            }
            const requestsWithInfo = await Promise.all((friendsReqs.map(async request => {
                const requester = await getUser(request)
                return requester
            })));
            console.log(requestsWithInfo)
            setFriendRequests(requestsWithInfo);
        }
        fetchFriends()

    }, [connectedUser.userId, getUser]);

    return (
        <div className="friend-request-list">
            {friendRequests.map(request => (
                <div key={request.userId} className="friend-request-item">
                    <div className="user-info">
                        <img src={request.userPfp} className="user-avatar" />
                        <span className="user-nick">{request.userNick}</span>
                    </div>
                    <button className="accept-button" onClick={() => {
                        acceptFriend(connectedUser.userId, request.userId)
                        setFriendRequests(friendRequests.filter(currentRequest => request.userId != currentRequest.userId))
                        
                        }}>Accept</button>
                </div>
            ))}
        </div>
    );
};

export default FriendRequests;
