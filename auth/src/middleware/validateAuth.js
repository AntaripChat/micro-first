const validatePassword = (password) => {
  const passwordRegex = /^(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{6,}$/;
  return passwordRegex.test(password);
};

export const validateSignUp = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    console.log("Sign-up validation failed: Email or password missing");
    return res.status(400).json({ message: "Email and password are required" });
  }
  if (!validatePassword(password)) {
    console.log(`Sign-up validation failed: Invalid password for email ${email}`);
    return res.status(400).json({
      message: "Password must be at least 6 characters long and include at least one special character (@, #, !, etc.)"
    });
  }
  next(); // Proceed to controller if validation passes
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    console.log("Login validation failed: Email or password missing");
    return res.status(400).json({ message: "Email and password are required" });
  }
  next();
};