
import './App.css';
import PostItem from './postItem/PostItem';
import posts from './postItem/posts';
import { useState } from 'react';
import LeftMenu from './leftmenu/LeftMenu';
import NavBar from './navBar/NavBar';
import AddPost from './AddPost/AddPost';
import Friends from './friends/Friends_bar'

function App() {

  const [PostList,setPostList]=useState(posts)

 return (
   <html lang="en" style={{ height: '100%' }}>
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
       <NavBar />
       <div class="container-fluid" style={{ backgroundColor: "#f0f0f0", color: "#333", minHeight: '100vh' }} >
         <div class="row">
           <LeftMenu />
           <div class="col-6 vh-100">
             <AddPost />
             <div class="col gx-3">
               {PostList.map((post) => (
                 <PostItem {...post} />
               ))}
             </div>
           </div>
           <div class="col-3 vh-100"> contacts <Friends/></div>
         </div>
         <div class="row" style={{ backgroundColor: "#f0f0f0", color: "#333", minHeight: '100vh'}}></div>
         <div class="row" style={{ backgroundColor: "#f0f0f0", color: "#333", minHeight: '100vh'}}></div>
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
