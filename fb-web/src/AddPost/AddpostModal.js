import React, { useState } from 'react';

function AddPostModal({ closeModal, handleAddPost, id }) {
  const [inputValue, setInputValue] = useState('');
  const [image, setImage] = useState(null);
  const [fileSelected, setFileSelected] = useState(false);

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setImage(file);
    setFileSelected(true);
  };

  const addPost = () => {
    if (inputValue.trim() === '') return;
    const newPost = {
      id: id,
      text: inputValue,
      img: image ? URL.createObjectURL(image) : '',
      author: "oz gutman",
      authorPicture: "", // You can replace this with actual user data
      date: new Date().toLocaleDateString(),
    };
    handleAddPost(newPost);
    setInputValue('');
    setImage(null);
    setFileSelected(false);
    closeModal();
  };

  return (
    <div className="modal-overlay" style={overlayStyle}>
      <div className="modal-content" style={modalStyle}>
        <span className="close" onClick={closeModal}>&times;</span>
        <h2>Add Post</h2>
        <input
          type="text"
          placeholder="What's on your mind?"
          value={inputValue}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />
        <input type="file" accept="image/*" onChange={handleImageChange} style={{ marginBottom: "20px" }} />
        {fileSelected && (
          <img src={URL.createObjectURL(image)} alt="Selected" style={{ maxWidth: '100%', marginBottom: '20px' }} />
        )}
        <button onClick={addPost} style={{ marginBottom: "20px" }}>Add Post</button>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: "999",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  backgroundColor: "#fff",
  border: "1px solid #ccc",
  borderRadius: "20px",
  padding: "30px",
  width: "600px",
  maxHeight: "80vh",
  overflowY: "auto",
};

export default AddPostModal;