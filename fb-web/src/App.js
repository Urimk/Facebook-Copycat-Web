import './App.css';
import Login from './components/login/Login'
import Feed from './components/feed/Feed'

import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import React from 'react';
import Register from './components/register/Register';

function App() {
  
  var username = ""
  var users = [{'username': 'Rom', 'password': 'hakatom'}] //a working example of login info

  const addUser = function(user) {
    users.push(user)
  }

  const loginUser = function(loginInfo) {
    var result = false;
    users.forEach(user => {
      if ((user['username'] == loginInfo['username']) && (user['password'] == loginInfo['password'])) {
        username = loginInfo['username']
        result = true;
      }
    });
    console.log(username)
    return result;
  }


  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login loginFunc={loginUser}/>}></Route>
        <Route path='/feed' element={<Feed user={username} />}></Route>
        <Route path='/register' element={<Register/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;