export const validateUsername = (username) => {
    return username.length <= 16 && /^[a-zA-Z0-9]+$/.test(username);
  };
  
  export const validatePassword = (password) => {
    return /(?=.*[A-Z])(?=.*\d)/.test(password) && password.length >= 8;
  };
  
  export const validateConfirmPassword = (password, confirmPassword) => {
    return password === confirmPassword;
  };
  
  export const validateDisplayName = (displayName) => {
    return displayName.length <= 16 && /^[a-zA-Z0-9]+$/.test(displayName);
  };
  