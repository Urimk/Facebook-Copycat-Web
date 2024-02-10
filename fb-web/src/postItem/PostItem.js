
import { useState } from 'react';
import ShareScreen from './ShareScreen';
import Comment from './Comment';
function PostItem ({id ,text,img,author,authorFicture,date, PostList , setPostList })
{
  const [likeColor, setLikeColor] = useState('');
  const [likeClicked, setLikeClicked]=useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false); 
  const [showCommentModal, setShowCommentModal] = useState(false);
 
  const openCommentModal = () => {
    setShowCommentModal(true);
  };

  const closeCommentModal = () => {
    setShowCommentModal(false);
  };
  
  const like=()=>{
    if (!likeClicked) {
      setLikeColor('blue'); 
    } else {
      setLikeColor(''); 
    }
    setLikeClicked(!likeClicked);
  };
  const remove = () => {
    const updatedPostList = PostList.filter(post => post.id !== id);
    setPostList(updatedPostList);
  };
  const openShareModal = () => {
    setShareModalOpen(true);
  };

  const closeShareModal = () => {
    setShareModalOpen(false);
  };
    return (
      <div
        className="Post"
        style={{
          backgroundColor: "white",
          padding: "10px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          maxWidth: "75%",
          height: "25%",
          margin: "auto",
          marginBottom: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div className="card-body">
          <p className="card-text">
            {author} {text}
            
            <button
              onClick={remove}
              style={{ position: "absolute", top: "5px", right: "5px" }}
            >
              X
            </button>
          </p>
          <p className="card-text">
            <small className="text-muted">{date}</small>
          </p>
        </div>

        <img
          src={img}
          className="card-img-bottom"
          alt="..."
          style={{ maxWidth: "100%", height: "25%" }}
        />
        <li
          id="list"
          className="list-group-item d-flex justify-content-between align-items-center"
        ></li>
          {shareModalOpen && <ShareScreen onClose={closeShareModal} />}
         {showCommentModal && <Comment post={text} onClose={closeCommentModal} />}

      <div style={{ display: 'flex', justifyContent: 'space-between' }} className="button-container">
        <button onClick={openShareModal} style={{ color: "", marginRight: "0px", fontSize: "15px" }} className="like-button">
          <span className="icon">
            <i className="bi bi-share"></i>
          </span>
          {' '} 
          Share
        </button>

        <button onClick={openCommentModal} style={{ color: "", marginRight: "0px", fontSize: "15px" }} className="like-button">
          <span className="icon">
            <i className="bi bi-chat-fill"></i>
          </span>
          {' '} 
          Comment
        </button>

        <button onClick={like} style={{ color: likeColor, marginRight: "0px", fontSize: "15px" }} className="like-button">
          <span className="icon">
            <i className="bi bi-heart-fill"></i>
          </span>
          {' '} 
          Like
        </button>
      </div>
    </div>
    );
}export default PostItem