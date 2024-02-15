import React from "react";
import { useState } from 'react';
import './SubmitPost.css'
import { ReactComponent as UploadBtn } from '../../postactions/upload-svgrepo-com.svg'

const SubmitPost = ({ addPost, connectedUser, nightMode }) => {
  const [postContent, setPostContent] = useState('');
  const [postImage, setPostImage] = useState(null);

  const handleContentChange = (e) => {
    setPostContent(e.target.value);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPostImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentTime = new Date();
    const time = {year: currentTime.getFullYear(), month: currentTime.getMonth() + 1, day: currentTime.getDate(),
      hour: currentTime.getHours(), minute: currentTime.getMinutes()}

    var post = {
        likes: 0, shares: 0, authorId: connectedUser.userId, time: time, edited: false,
        content: postContent, authorName: connectedUser.userNick, authorPfp: connectedUser.userPfp, img: postImage,
        comments: []
    }

    addPost(post);

    // Reset state after submission
    setPostContent('');
    setPostImage(null);
  };

  return (
  <div className="submitPost">
      <form onSubmit={handleSubmit} className="submitForm">
        <textarea
          className="submitTextarea"
          placeholder="What's on your mind?"
          value={postContent}
          onChange={handleContentChange}
          style={{background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : ''}}
        ></textarea>

        <label className="submitLabel">
          <UploadBtn className="uploadBtn" />
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </label>

        {postImage && (
          <div>
            <img src={postImage} className="submitImage" alt="Uploaded Preview" />
          </div>
        )}

        <button type="submit" className="submitButton">
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default SubmitPost;
