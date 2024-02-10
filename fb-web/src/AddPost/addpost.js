import React, { useState } from 'react';
import './AddPost.css';
import messi from './messi.webp';
import AddPostModal from './AddpostModal'; // Correct import statement

function AddPost({ PostList, setPostList }) {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleAddPost = (newPost) => {
    setPostList([...PostList, newPost]);
    closeModal(); 
  };


  return (
    <div>
      <ul id="ul" className="list-group">
        <li id="list" className="list-group-item d-flex align-items-center">
          <form className="d-flex me-auto p-3" role="search">
            <div>
              <img
                id="img"
                src={messi}
                className="card-img-bottom"
                alt="..."
                style={{ maxWidth: "50%", height: "auto" }}
              />
            </div>
            <input
              className="form-control form-control-lg"
              type="text"
              placeholder="What's on your mind?"
              aria-label=".form-control-lg example"
              style={{ tabSize: "75%", backgroundColor: "#f5f5f5" }}
              disabled
            />
          </form>
          
          <div
            style={{ display: "flex", justifyContent: "space-between" }}
            className="button-container"
          >
            <button 
              onClick={openModal} 
              style={{ color: "", marginRight: "0px", fontSize: "15px" }}
              className="like-button"
            >
              <span className="icon">
                <i className="bi bi-share"></i>
              </span>{" "}
              Add
            </button>
          </div>
          {showModal && <AddPostModal closeModal={closeModal} handleAddPost={handleAddPost} id={PostList.lentgh}/>}
        </li>
      </ul>
    </div>
  );
}

export default AddPost;
  