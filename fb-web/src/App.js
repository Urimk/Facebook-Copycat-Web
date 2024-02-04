
import './App.css';
import PostItem from './postItem/PostItem';
import posts from './postItem/posts';
import BoxPage from './AddPost/addpost'
function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Bootstrap demo</title>
        <link
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
          rel="stylesheet"
          integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
      </head>
      <body>
        <nav className="navbar bg-white-tertiary">
          <div className="container-fluid">
            <i class="bi bi-facebook"></i>
            <form className="d-flex me-auto p-3" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </nav>

        <div class="container-fluid">
          <div class="row">
            <div class="col-3 bg-light vh-100">
              <ul class="list-group">
                <li class="list-group-item d-flex align-items-center">
                  <i class="bi bi-people"></i>
                  <span class="w-100 m-1 ms-3">Friends</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex align-items-center">
                  <i class="bi bi-clock-fill"></i>
                  <span class="w-100 m-1 ms-3">Memories</span>

                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex align-items-center">
                  <i class="bi bi-shop-window"></i>
                  <span class="w-100 m-1 ms-3"> Saved</span>

                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex align-items-center">
                  <i class="bi bi-person-circle"></i>
                  <span class="w-100 m-1 ms-3"> Groups</span>

                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-play-btn-fill"></i>
                  <span class="w-100 m-1 ms-3">Video</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-shop-window"></i>
                  <span class="w-100 m-1 ms-3"> Marketplace</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-newspaper"></i>
                  <span class="w-100 m-1 ms-3">Feeds</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-shop-window"></i>
                  <span class="w-100 m-1 ms-3">Events</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-arrow-down-circle-fill"></i>
                  <span class="w-100 m-1 ms-3">See more</span>
                  <span class="badge bg-primary rounded-pill"></span>
                </li>
              </ul>
            </div>
            <div class="col-7 bg-light vh-100">
              <ul class="list-group">
                <li class="list-group-item d-flex align-items-center">
                  <form className="d-flex me-auto p-3" role="search">
                    <input
                      className="form-control form-control-lg"
                      type="text"
                      placeholder="what your mind? {"
                      aria-label=".form-control-lg example"
                      style={{ backgroundColor: '#f5f5f5' }}
                    />
                  </form>
                </li>
                <li class="list-group-item d-flex justify-content-between align-items-center">
                  <i class="bi bi-camera-video-fill"> Live video </i>
                  <i class="bi bi-file-earmark-image"> photo/ficture</i>
                  <i class="bi bi-emoji-smile-fill "> feelings/acticity</i>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL"
          crossOrigin="anonymous"
        ></script>
      </body>
    </html>
  );
}

export default App;
