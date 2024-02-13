import React, { useState } from 'react';
import './register.css';
import {
  validateUsername,
  validatePassword,
  validateConfirmPassword,
  validateDisplayName,
} from './validations.js';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    displayName: '',
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = '';

    switch (name) {
      case 'username':
        error = validateUsername(value) ? '' : 'Username must contain only letters and numbers and shorter than 16 characters';
        break;
      case 'password':
        error = validatePassword(value) ? '' : 'Password must have an uppercase letter and a number';
        break;
      case 'confirmPassword':
        error = validateConfirmPassword(formData.password, value) ? '' : 'Passwords do not match';
        break;
      case 'displayName':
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
      // Your existing submission logic...

      // Reset errors
      setErrors({});
    }
  };

  const closePopup = () => {
    setShowPopup(false);
  };

  return (
    <div>
      <div id="background"></div>
      <div id="main_container">
        <h2 id="main_title">Register</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            id="username"
            className="box"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <br />
          <input
            type="password"
            name="password"
            id="password"
            className="box"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <br />
          <input
            type="password"
            name="confirmPassword"
            id="confirm_pass"
            className="box"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <br />
          <input
            type="text"
            name="displayName"
            id="display_name"
            className="box"
            placeholder="Display Name"
            value={formData.displayName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <br />
          <label id="upload_pic">
            Profile Picture:
            <input id="upload_button" type="file" accept="image/*" />
            <label htmlFor="upload_button" id="inner_button">
              Select File
            </label>
          </label>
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
