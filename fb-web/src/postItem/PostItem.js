function PostItem ({text,img,author,authorFicture,date}){
    return (
      <div className="Post" style={{ backgroundColor: 'white', padding: '10px', borderRadius: '10px' ,border: '1px solid #ddd'
      ,maxWidth: '75%', height: '25%', margin: 'auto', marginBottom: '20px', display: 'flex',flexDirection: 'column',
      justifyContent: 'center'}}>
      <div className="card-body">
        <p className="card-text">{author} {text}</p>
        <p className="card-text"><small className="text-muted">{date}</small></p>
      </div>
      
      <img src={img} className="card-img-bottom" alt="..." 
       style={{maxWidth: '100%', height: '25%'}}/>
    </div>
     
    );
}export default PostItem