const express = require("express");
const app = express();
const path = require("path");
const engine = require("ejs-mate");
const methodOverride = require("method-override");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local").Strategy;
const mongoSanitize = require("express-mongo-sanitize");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

if (process.env.NODE_ENV !== "production") {
    dotenv.config();
}

const ExpressError = require("./utils/ExpressError");
const connectDB = require("./config/dbConnect");
const User = require("./models/usersDB");

// 1. Database Connection
connectDB();

// 2. Basic Settings
app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 3. Static & Body Parsers (MANDATORY ORDER)
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(cookieParser());

// Ignore favicon requests to prevent unnecessary 404 errors in logs
app.get('/favicon.ico', (req, res) => res.status(204).end());

// 4. SESSION & FLASH
const store = MongoStore.create({
    mongoUrl: process.env.MONGO_URL,
    crypto: {
        secret: process.env.SESSION_SECRET || "fallbacksecret",
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

const sessionOptions = {
    store: store,
    secret: process.env.SESSION_SECRET || "fallbacksecret",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(session(sessionOptions));
app.use(flash());

// 5. SECURITY LAYER (Temporarily disabled mongoSanitize due to getter error)
// app.use(
//     mongoSanitize({
//         replaceWith: "_",
//     })
// );


app.use(
    helmet({
        contentSecurityPolicy: false, 
        crossOriginEmbedderPolicy: false,
    })
);



// 6. PASSPORT SETUP
app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy({ usernameField: "email", passwordField: "password" }, User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


// 7. RES.LOCALS
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});


// 8. ROUTERS
const postRouter = require("./routers/postRouter");
const userRouter = require("./routers/userRouter");
const reviewRouter = require("./routers/reviewRouter");

app.use("/api/blogs", postRouter);
app.use("/api/auth", userRouter);
app.use("/api/blogs/:id/reviews", reviewRouter);

// Root route redirect
app.get("/", (req, res) => res.redirect("/api/blogs"));


// 9. ERROR HANDLING
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID Format!";
    }
    
    if (req.flash) {
        req.flash("error", message);
    }

    const redirectUrl = req.get('Referer') || "/api/blogs";
    
    if (req.originalUrl === "/api/blogs" || !req.get('Referer')) {
        return res.status(statusCode).send(`Error ${statusCode}: ${message}`); 
    }

    res.status(statusCode).redirect(redirectUrl);
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log(`app is listening on port : ${port}`);
});