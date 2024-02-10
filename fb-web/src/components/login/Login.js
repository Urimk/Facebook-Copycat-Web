
import React from 'react';
import './Login.css';
import { Link , useNavigate } from 'react-router-dom';
import { useRef } from 'react';


const Login = ({loginFunc}) => {
  
  const usernameBox = useRef(null)
  const passwordBox = useRef(null)
  const wrongInfo = useRef(null); // will probably want to delete when i figure out a better way to get element by id

  const navigate = useNavigate()

  const attemptLogin = function() {
    var loginInfo = {'username': usernameBox.current.value, "password": passwordBox.current.value}
    var connectionStatus = loginFunc(loginInfo);
    if(connectionStatus) {
      //authentication was successful
      navigate("/feed", {state: {username: loginInfo['username']}})
    }
    else{
      if(wrongInfo.current){
        wrongInfo.current.classList.remove('hidden');
      }

    }
  }

  return (
    <div>
      <div id="background"></div>
      <div id="main_container">
        <h2 id="main_title">Log in to Facebook</h2>
        <p ref={wrongInfo} id='incorrect_login' className='hidden'>incorrect username or password!</p>
        <form>
          <input ref={usernameBox} type="text" name="username" id="username" className="box" placeholder="Username" />
          <br />
          <input ref={passwordBox} type="password" name="password" id="password" className="box" placeholder="Password"/>
          <br />
        </form>
        <button id="login_button" onClick={attemptLogin}>Login</button>
        <button type='button' id='go_register_button'>Register</button>
      </div>
    </div>
  );
};

export default Login;