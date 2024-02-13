
import React from 'react';
import './Register.css';


const Register = () => {
  return (
    <div>
      <div id="background"></div>
      <div id="main_container">
        <h2 id="main_title">Register</h2>
        <form>
          <input type="text" name="username" id="username" className="box" placeholder="Username" />
          <br />
          <input type="password" name="password" id="password" className="box" placeholder="Password"/>
          <br />
          <input type="password" name="confirmPassword" id="confirm_pass" className="box" placeholder="Confirm Password" />
          <br />
          <input type="text" name="displayName" id="display_name" className="box" placeholder="Display Name"/>
          <br />
          <label id="upload_pic">
            Profile Picture:
            <input id="upload_button" type="file" accept="image/*"/>
            <label for="upload_button" id="inner_button">Select File</label>
          </label>
          <br />
          <button type="submit" id="register_button">Register</button>
        </form>
      </div>
    </div>
  );
};

export default Register;
