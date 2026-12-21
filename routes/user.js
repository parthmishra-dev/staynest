const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/users.js");

router.route("/signup")
.get(userController.renderSignupForm) // SIGNUP PAGE
.post(wrapAsync(userController.signup)); // SIGNUP LOGIC

router.route("/login")
.get( userController.renderLoginForm) // LOGIN PAGE
.post(saveRedirectUrl,
  passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: true,
  }),
  userController.login
); // LOGIN LOGIC

router.get("/logout", userController.logout); // LOGOUT

module.exports = router;