function PostItem ({text,image,author,authorFicture,date}){
    return (
      <div className="post">
        <div className="post-header">
          <img
            className="post-ficture"
            src={image} 
            alt="..."
          />
          <div className="post-info">
            <p className="post-username">{author}</p>
            <img src={authorFicture} alt="..."  />
            <p className="post-timestamp">{date}</p>
          </div>
        </div>
        <div className="post-content">
          <p>{text}</p>
        </div>
        {}
      </div>
    );
}export default PostItem