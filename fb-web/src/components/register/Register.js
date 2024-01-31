
import React from 'react';
import './register.css';


const Register = () => {
  return (
    <div>
      <div id="background"></div>
      <div id="main_container">
        <h2 id="main_title">Register</h2>
        <form>
          <input type="text" name="username" id="username" className="box" placeholder="Username" />
          <br />
          <label>
            Password:
            <input type="password" name="password" />
          </label>
          <br />
          <label>
            Confirm Password:
            <input type="password" name="confirmPassword" />
          </label>
          <br />
          <label>
            Display Name:
            <input type="text" name="displayName" />
          </label>
          <br />
          <label>
            Profile Picture:
            <input type="file" accept="image/*"/>
          </label>
          <br />
          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
