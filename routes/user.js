const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/users.js");

router.get("/signup", userController.renderSignupForm);

//SignUp Form
router.post("/signup", wrapAsync(userController.signup));

//Login Form
router.get("/login", userController.renderLoginForm);

//First Authenticating the User 
router.post("/login",
    saveRedirectUrl, 
    passport.authenticate("local", { 
        failureRedirect: "/login", 
        failureFlash: true 
    }), 
    wrapAsync(userController.login)
);

//LogOut functionality
router.get("/logout", userController.logout);

module.exports = router;