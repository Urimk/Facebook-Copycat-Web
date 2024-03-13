import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import './register.css';
import {
  validateUsername,
  validatePassword,
  validateConfirmPassword,
  validateDisplayName,
} from './validations.js';
import { DBContext } from '../DBMethods/DBMethods.js';



const Register = () => {
  const { doesUserExist, addUser, nightMode } = useContext(DBContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: '',
    userPass: '',
    confirmPassword: '',
    userNick: '',
    userPfp: '',

  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [pfpImage, setPfpImage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'userName' && errors.userNameError) {
      setErrors((prevErrors) => ({ ...prevErrors, userNameError: '' }));
    }

    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  // After handling the image upload save the image locally
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Img = reader.result;
        setPfpImage(base64Img);
      }
      reader.readAsDataURL(file);
    }
  };


  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = '';

    switch (name) {
      case 'userName':
        error = validateUsername(value) ? '' : 'Username must contain only letters and numbers and shorter than 16 characters';
        break;
      case 'userPass':
        error = validatePassword(value) ? '' : 'Password must have an uppercase letter and a number and be 8 digits or longer';
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(formData.userPass, value) ? '' : 'Passwords do not match';
        break;
      case 'userNick':
        error = validateDisplayName(value) ? '' : 'Display name must contain only letters and numbers and shorter than 16 characters';
        break;
      default:
        break;
    }

    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(errors).some((error) => error !== '')) {
      setShowPopup(true);
    } else {
      console.log(doesUserExist(formData.userName));
      if (doesUserExist(formData.userName)) {
        setShowPopup(true);
        setErrors({ userNameError: 'Username is already taken' });
      } else {
        const newUser = { ...formData, userPfp: pfpImage };
        console.log(newUser);
        if (addUser(newUser)) {

          navigate('/login');

          setFormData({
            userName: '',
            userPass: '',
            confirmPassword: '',
            userNick: '',
            userPfp: '',
          });
          setErrors({});
        }
      }
    };
  }

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div>
      <div id="background"></div>
      <div id="main_container" style={{ background: nightMode ? '#0060df' : '' }}>
        <h2 id="main_title" style={{ color: nightMode ? '#000' : '' }}>Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="userName"
            id="username"
            className={`box ${nightMode ? 'nightMode' : ''}`}
            placeholder="Username"
            value={formData.userName}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
          />
          <br />
          <input
            type="password"
            name="userPass"
            id="password"
            className={`box ${nightMode ? 'nightMode' : ''}`}
            placeholder="Password"
            value={formData.userPass}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
          />
          <br />
          <input
            type="password"
            name="confirmPassword"
            id="confirm_pass"
            className={`box ${nightMode ? 'nightMode' : ''}`}
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
          />
          <br />
          <input
            type="text"
            name="userNick"
            id="display_name"
            className={`box ${nightMode ? 'nightMode' : ''}`}
            placeholder="Display Name"
            value={formData.userNick}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
          />
          <br />
          <label id="upload_pic">
            Profile Picture:
            <input id="upload_button" type="file" accept="image/*" onChange={handleImageUpload} />
            <label htmlFor="upload_button" id="inner_button">
              Select File
            </label>
          </label>
          {pfpImage && (
            <div>
              <img id="pfp_preview" src={pfpImage} />
            </div>
          )}
          <br />
          <button type="submit" id="register_button">
            Register
          </button>
        </form>
        {showPopup && (
          <div className="popup">
            <div className="popup-content">
              <h3 className='error-text'>Error!</h3>
              <ul>
                {Object.values(errors)
                  .filter((error) => error !== '')
                  .map((error, index) => (
                    <li className='error-text' key={index}>{error}</li>
                  ))}
              </ul>
              <button className="close" onClick={closePopup}>
                Close
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Register;
