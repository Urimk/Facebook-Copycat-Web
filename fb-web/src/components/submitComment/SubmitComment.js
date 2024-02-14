import React from "react";
import { useState } from 'react';
import { ReactComponent as EnterBtn } from '../../postactions/send-alt-1-svgrepo-com.svg'
import './SubmitComment.css'

const SubmitComment = ({ addComment, postId }) => {
  const [commentContent, setCommentContent] = useState('');

  const handleContentChange = (e) => {
    setCommentContent(e.target.value);
  };


  const handleSubmit = (e) => {
    e.preventDefault();


    var comment = {
        authorId: 33333333, time: "now", edited: false,
        content: commentContent, authorName: "someone", authorPfp: ""
    }
    console.log("postid::: " + postId)
    addComment(comment, postId);

    // Reset state after submission
    setCommentContent('');
  };

  return (
  <div className="submitComment">
      <form onSubmit={handleSubmit} className="submitCommentForm">
        <textarea
          className="submitCommentTextarea"
          placeholder="Comment"
          value={commentContent}
          onChange={handleContentChange}
        ></textarea>
        <EnterBtn type="submit" className="submitCommentButton" onClick={handleSubmit}/>
      </form>
    </div>
  );
};

export default SubmitComment;
 