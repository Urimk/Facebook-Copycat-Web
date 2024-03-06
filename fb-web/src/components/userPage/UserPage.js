import React, { useState, useEffect } from 'react';
import './UserPage.css'; // Import your UserPage styles

const UserPage = ({ userId, onClose, jwtToken }) => {
   const [userDetails, setUserDetails] = useState({
      name: '',
      profilePic: '',
      isFriend: false,
   });

   useEffect(() => {
      const fetchUserDetails = async () => {
         try {
            const response = await fetch(`http://foo.com/api/users/${userId}`, {
               headers: {
                  Authorization: `Bearer ${jwtToken}`,
               },
            });
            const userData = await response.json();

            setUserDetails({
               name: userData.name,
               profilePic: userData.profilePic,
               isFriend: userData.isFriend,
            });
         } catch (error) {
            console.error('Error fetching user details:', error);
         }
      };

      fetchUserDetails();
   }, [userId, jwtToken]);

   const sendFriendRequest = async () => {
      try {
         await fetch(`http://foo.com/api/users/${userId}/friends`, {
            method: 'POST',
            headers: {
               Authorization: `Bearer ${jwtToken}`,
            },
         });

         setUserDetails((prevDetails) => ({
            ...prevDetails,
            isFriend: true,
         }));
      } catch (error) {
         console.error('Error sending friend request:', error);
      }
   };

   return (
      <div>
         <div className="overlay"></div>
         <div className="user-page">
            <div className="user-details">
               <img className="user-profile-pic" src={userDetails.profilePic} alt="Profile" />
               <div className="user-name">{userDetails.name}</div>
            </div>
            {!userDetails.isFriend ? (
               <button
                  className="send-friend-request-btn"
                  onClick={sendFriendRequest}
                  disabled={userDetails.isFriend}
               >
                  {userDetails.isFriend ? 'Friend Request Sent' : 'Send Friend Request'}
               </button>
            ) : (
               <div className="friend-request-sent">Friend Request Sent</div>
            )}
            <button className="close-btn" onClick={onClose}>
               Close
            </button>
         </div>
      </div>
   );
};

export default UserPage;
