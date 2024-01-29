
import React from 'react';

const Register = () => {
  return (
    <div>
      <h2>Register</h2>
      <form>
        <label>
          Username:
          <input type="text" name="username" />
        </label>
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
  );
};

export default Register;
