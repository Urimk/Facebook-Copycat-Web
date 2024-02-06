import './AddPost.css'
function AddPost(){
    return(
        <ul class="list-group" style={{ backgroundColor: 'white',marginTop: '20px', padding: '30px', borderRadius: '20px' ,border: '1px solid #ddd'
        ,maxWidth: '75%', height: '20%', margin: 'auto', marginBottom: '20px', display: 'flex',flexDirection: 'column',
        justifyContent: 'center'}}>
          <li class="list-group-item d-flex align-items-center">
            <form className="d-flex me-auto p-3" role="search">
              <input
                className="form-control form-control-lg"
                type="text"
                placeholder="what your mind?"
                aria-label=".form-control-lg example"
                style={{ tabSize:'75%',backgroundColor: "#f5f5f5" }}
              />
            </form>
          </li>
          <li class="list-group-item d-flex justify-content-between align-items-center"
          style={{border: '1px solid #ddd', fontSize: '14px'  }} >
            <i class="bi bi-camera-video-fill"> Live video </i>
            <i class="bi bi-file-earmark-image"> photo/ficture</i>
            <i class="bi bi-emoji-smile-fill "> feelings/acticity</i>
          </li>
        </ul>
    );
}export default AddPost
  