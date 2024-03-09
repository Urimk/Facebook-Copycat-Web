import React, { useContext } from "react";
import { useState } from 'react';
import './SubmitPost.css'
import { ReactComponent as UploadBtn } from '../../postactions/upload-svgrepo-com.svg'
import { DBContext } from "../DBMethods/DBMethods";

const SubmitPost = ({ connectedUser }) => {
  const {addPost, nightMode} = useContext(DBContext);
  const [postContent, setPostContent] = useState('');
  const [postImageUrl, setPostImageUrl] = useState('');

  const handleContentChange = (e) => {
    setPostContent(e.target.value);
  };


  // After handling the image upload save the image locally
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    const imageUrl = URL.createObjectURL(file);
    setPostImageUrl(imageUrl);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentTime = new Date();
    const time = {
      year: currentTime.getFullYear(), month: currentTime.getMonth() + 1, day: currentTime.getDate(),
      hour: currentTime.getHours(), minute: currentTime.getMinutes()
    }

    var post = {
      likes: 0, shares: 0, authorId: connectedUser.userId, time: time, edited: false,
      content: postContent, authorName: connectedUser.userNick, authorPfp: connectedUser.userPfp, img: postImageUrl,
      comments: []
    }

    if (post.img == "" && post.content == "") {
      return;
    }
    addPost(post, connectedUser.userId);

    // Reset state after submission
    setPostContent('');
    setPostImageUrl('');
  };

  return (
    <div className="submitPost">
      <form onSubmit={handleSubmit} className="submitForm">
        <textarea
          className="submitTextarea"
          placeholder="What's on your mind?"
          value={postContent}
          onChange={handleContentChange}
          style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
        ></textarea>
        {postImageUrl != '' && (
          <div>
            <img src={postImageUrl} className="submitImage" />
          </div>
        )}
        <label className="submitLabel">
          <UploadBtn className="uploadBtn" />
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </label>
        <button type="submit" className="submitButton">
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default SubmitPost;
