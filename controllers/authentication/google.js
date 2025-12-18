const passport = require("passport");
const GoogleStrategy = require('passport-google-oauth').OAuth2Strategy;
const { generateTokenResponse } = require("./index");
const { User } = require("../../models");
const { Buffer } = require("buffer");
const { DefaultSubscription, checkIsSubValid } = require("../../handlers/subscription");

module.exports = (app) => {
    app.use(passport.initialize());
    // app.use(passport.session());
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: `${process.env.APP_URL}/app/auth/google/callback`
    },
        function (accessToken, refreshToken, profile, done) {
            User.findOne({ $or: [{ googleId: profile.id }, { email: profile.emails[0].value }] }).then(user => {
                if (user) {
                    user.googleId = profile.id;
                    user.googleRefreshToken = refreshToken;
                    user.googleAccessToken = accessToken;
                    if (user.subscription) {
                        let subObj = checkIsSubValid(user.subscription);
                        user.subscription = subObj;
                    }
                    else{
                        user.subscription = DefaultSubscription;
                    }
                    user.save().then((user) => {
                        done(null, user);
                    })
                } else {
                    // create one
                    let newUser = new User({
                        googleId: profile.id,
                        googleRefreshToken: refreshToken,
                        googleAccessToken: accessToken,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        profileImage: profile.photos[0].value,
                        emailVerified: profile.emails[0].verified,
                        subscription: DefaultSubscription,
                    });

                    newUser.save().then((newUser) => {
                        done(null, newUser);
                    })
                }
            })
        }
    ));

    passport.serializeUser((user, done) => {
        done(null, user);
    });
    passport.deserializeUser(function (id, done) {
        done(err, id);
    });

    app.get(
        '/app/auth/google',
        passport.authenticate('google', {
            // scope: ['https://www.googleapis.com/auth/plus.login', 'https://www.googleapis.com/auth/userinfo.email'],
            scope: ['profile', 'email'],
            // session: false
        })
    );

    app.get(
        '/app/auth/google/callback',
        (req, res, next) => {
            passport.authenticate('google', { session: false }, (err, user, option) => {
                if (err) {
                    res.redirect(`${process.env.FRONT_END_URL}/error?m=${Buffer.from(err.toString()).toString("base64")}`);
                    return;
                }

                let token = generateTokenResponse(user, 'google').token;
                res.redirect(`${process.env.FRONT_END_URL}/login?t=${Buffer.from(token).toString("base64")}`);
            })(req, res, next);
        }
    );


}