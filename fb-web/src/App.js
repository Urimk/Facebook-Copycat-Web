import './App.css';
import Login from './components/login/Login'
import Register from './components/register/Register';
import Feed from './components/feed/Feed'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import DBMethods from './components/DBMethods/DBMethods';

function App() {
  return (
    <div className="App">
      <DBMethods>
      <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}/>
        <Route path='/feed/:wallId?' element={<Feed/>}></Route>
        <Route path='/' element={<Navigate to={'/login'}/>}/>
      </Routes>
      </BrowserRouter>
      </DBMethods>
    </div>
  );
};

export default App;


