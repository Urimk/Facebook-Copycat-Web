import './App.css';
import Login from './components/login/Login'
import Register from './components/register/Register';
import Feed from './components/feed/Feed'
import ChangeInfo from './components/changeInfo/ChangeInfo';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import DBMethods from './components/DBMethods/DBMethods';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <DBMethods>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/register' element={<Register/>}/>
        <Route path='/feed/:wallId?' element={<Feed/>}></Route>
        <Route path='/editUser' element={<ChangeInfo/>}></Route>
        <Route path='/' element={<Navigate to={'/login'}/>}/>
      </Routes>
      </DBMethods>
      </BrowserRouter>
    </div>
  );
};

export default App;


