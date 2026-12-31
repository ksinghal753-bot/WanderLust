const User = require("../models/user");

//render signup form
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

//SignUp
module.exports.signup = async(req, res) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({email, username}); 
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);

        //login automatically after signup
        req.login(registeredUser, (err) => {
            if (err) {
                next(err);
            }
            req.flash("success", "Welcome to WanderLust!");
            res.redirect("/listings");
        });
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/signup");
    }
};

//render login form
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

//Login
module.exports.login = async (req, res) => {
    try {
        req.flash("success", "Welcome back to WanderLust!");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    } catch (error) {
        req.flash("error", error.message);
        res.redirect("/login");
    }
};

//logout
module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success", "You are logged out!");
        res.redirect("/listings");
    });
};