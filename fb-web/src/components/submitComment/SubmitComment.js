import React, { useContext } from "react";
import { useState } from 'react';
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'
import './SubmitComment.css'
import {DBContext} from "../DBMethods/DBMethods";

const SubmitComment = ({ connectedUser, postId}) => {
  const {addComment, nightMode} = useContext(DBContext);
  const [commentContent, setCommentContent] = useState('');

  const handleContentChange = (e) => {
    setCommentContent(e.target.value);
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    const currentTime = new Date();
    const time = {year: currentTime.getFullYear(), month: currentTime.getMonth() + 1, day: currentTime.getDate(),
      hour: currentTime.getHours(), minute: currentTime.getMinutes()}

    var comment = {
        authorId: connectedUser.userId, time: time, edited: false,
        content: commentContent, authorName: connectedUser.userNick, authorPfp: connectedUser.userPfp
    }
    addComment(comment, postId);

    // Reset state after submission
    setCommentContent('');
  };

  return (
  <div className="submitComment" >
      <form onSubmit={handleSubmit} className="submitCommentForm">
        <textarea
          className="submitCommentTextarea"
          placeholder="Comment"
          value={commentContent}
          onChange={handleContentChange}
          style={{background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : ''}}
        ></textarea>
        <EnterBtn type="submit" className="submitCommentButton" onClick={handleSubmit}
        style={{'backgroundColor': nightMode ? 'transparent' : '', color: nightMode ? '#FFF' : ''}}/>
      </form>
    </div>
  );
};

export default SubmitComment;
 