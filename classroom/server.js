const express = require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
//const cookieParser = require("cookie-parser");
const session = require("express-session");

/*
app.use(cookieParser("secretcode"));

//sending signed cookie
app.get("/getsignedcookie", (req, res) => {
    res.cookie("made-in", "India", { signed: true });
    res.send("signed cookie sent");
});

//verify signed cookie
app.get("/verify", (req, res) => {
    console.log(req.signedCookies);
    res.send("verified");
});

//cookies
app.get("/getcookies", (req, res) => {
    res.cookie("great", "hello");  
    res.send("sent you some cookies!");
});

app.get("/greet", (req, res) => {
    let {name = "anonymous"} = req.cookies;
    res.send(`Hi, ${name}`);
});

app.get("/", (req, res) => {
    console.dir(req.cookies);
    res.send("Hi, I am root!");
});

app.use("/users", users);
app.use("/posts", posts);

*/

const sessionOptions = {
    secret: "mysupersecretstring", 
    resave: false, 
    saveUninitialized: true,
};

app.use(session(sessionOptions));

//Storing using Express Session
app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    //console.log(req.session);
    req.session.name = name;
    //console.log(req.session.name);
    res.redirect("/hello");
});

//Using the stored value using Express Session
app.get("/hello", (req, res) => {
    res.send(`hello! ${req.session.name}` );
});

/*
app.get("/reqcount", (req, res) => {
    if (req.session.count) {
        req.session.count++;
    } else {
        req.session.count = 1;
    }
    res.send(`You sent a request ${req.session.count} times`);
});

app.get("/test", (req, res) => {
    res.send("test successful!");
});
*/

app.listen(3000, () => {
    console.log("Server is listening to 3000");
});

