
import React, { useContext } from 'react';
import './Login.css';
import { Link, redirect, useNavigate, useLocation } from 'react-router-dom';
import { useRef } from 'react';
import { DBContext } from '../DBMethods/DBMethods';


const Login = () => {
  const { nightMode } = useContext(DBContext);
  const loginFunc = useContext(DBContext).loginUser;
  const { state } = useLocation();
  const error = state ? state.error : null;

  const usernameBox = useRef(null)
  const passwordBox = useRef(null)
  const wrongInfo = useRef(null);

  const navigate = useNavigate()

  const attemptLogin = async function () {
    var loginInfo = { 'userName': usernameBox.current.value, "userPass": passwordBox.current.value }
    var connectedUser = await loginFunc(loginInfo, wrongLogin);
    if (connectedUser != null) {
      //authentication was successful
      navigate("/feed", { state: { user: connectedUser } })
    }
    else {
      if (wrongInfo.current) {
        wrongInfo.current.classList.remove('hidden');
      }

    }
  }

  const wrongLogin = () => {
 if (wrongInfo.current) {
        wrongInfo.current.classList.remove('hidden');
      }
  }


  return (
    <div>
      <div id="background"></div>
      <div id="main_container" style={{ background: nightMode ? '#0060df' : '' }}>
        <h2 id="main_title" style={{ color: nightMode ? '#000' : '' }}>Log in to Facebook</h2>
        <p ref={wrongInfo} id='incorrect_login' className={!error ? 'hidden' : ''}>{error ? 'please log-in again' : 'incorrect username or password!'}</p>
        <form>
          <input ref={usernameBox} type="text" name="username" id="username"
            className={`box ${nightMode ? 'nightMode' : ''}`} placeholder="Username" style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }} />
          <br />
          <input ref={passwordBox} type="password" name="password" id="password"
            className={`box ${nightMode ? 'nightMode' : ''}`} placeholder="Password" style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }} />
          <br />
        </form>
        <button id="login_button" onClick={attemptLogin}>Login</button>
        <button type='button' id='go_register_button' onClick={() => navigate("/register")}>Register</button>
      </div>
    </div>
  );
};

export default Login;