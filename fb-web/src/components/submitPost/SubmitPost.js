import React, { useContext } from "react";
import { useState } from 'react';
import './SubmitPost.css'
import { ReactComponent as UploadBtn } from '../../postactions/upload-svgrepo-com.svg'
import { DBContext } from "../DBMethods/DBMethods";

const SubmitPost = ({ connectedUser }) => {
  const {addPost, nightMode} = useContext(DBContext);
  const [postContent, setPostContent] = useState('');
  const [postImage, setPostImage] = useState('');

  const handleContentChange = (e) => {
    setPostContent(e.target.value);
  };


  // After handling the image upload save the image locally
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Img = reader.result;
        setPostImage(base64Img);
      }
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    var post = {
      likes: 0, shares: 0, authorId: connectedUser.userId, postTime: 'now', edited: false,
      content: postContent, authorName: connectedUser.userNick, authorPfp: connectedUser.userPfp, img: postImage,
      comments: []
    }

    if (post.img == "" && post.content == "") {
      return;
    }
    addPost(post, connectedUser.userId);

    // Reset state after submission
    setPostContent('');
    setPostImage('');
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
        {postImage != '' && (
          <div>
            <img src={postImage} className="submitImage" />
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
