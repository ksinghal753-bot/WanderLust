module.exports.isLoggedIn = (req, res, next) => {
    //Authenticating the user
    if (!req.isAuthenticated()) {
        req.flash("error", "You must be logged in!");
        return res.redirect("/login");
    }
    next();
}

