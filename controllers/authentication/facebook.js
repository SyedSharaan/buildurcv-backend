const passport = require("passport");
const FacebookStrategy = require("passport-facebook").Strategy;
const { generateTokenResponse } = require("./index");
const { User } = require("../../models");
const { Buffer } = require("buffer");
const { DefaultSubscription, checkIsSubValid } = require("../../handlers/subscription");

module.exports = (app) => {
    app.use(passport.initialize());

    passport.use(new FacebookStrategy({
        clientID: process.env.FACEBOOK_CLIENT_ID,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
        callbackURL: `${process.env.APP_URL}/app/auth/facebook/callback`,
        profileFields: ['id', 'email', 'displayName', 'photos']
    },
        function (accessToken, refreshToken, profile, done) {
            console.log(profile);
            User.findOne({ $or: [{ facebookId: profile.id }, { email: profile.emails[0].value }] }).then(user => {
                if (user) {
                    user.facebookId = profile.id;
                    user.facebookAccessToken = accessToken;
                    user.facebookRefreshToken = refreshToken;
                    if (user.subscription) {
                        let subObj = checkIsSubValid(user.subscription);
                        user.subscription = subObj;
                    }
                    else {
                        user.subscription = DefaultSubscription;
                    }
                    user.save().then((user) => {
                        done(null, user);
                    })
                } else {
                    // create one
                    let newUser = new User({
                        facebookId: profile.id,
                        facebookAccessToken: accessToken,
                        facebookRefreshToken: refreshToken,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        profileImage: profile.photos[0].value,
                        emailVerified: true,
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
        '/app/auth/facebook',
        passport.authenticate('facebook', {
            scope: ['email'],
            session: false
        })
    );

    app.get(
        '/app/auth/facebook/callback',
        (req, res, next) => {
            passport.authenticate('facebook', { session: false }, (err, user, option) => {
                if (err) {
                    res.redirect(`${process.env.FRONT_END_URL}/error?m=${Buffer.from(err.toString()).toString("base64")}`);
                    return;
                }

                let token = generateTokenResponse(user, 'facebook').token;
                res.redirect(`${process.env.FRONT_END_URL}/login?t=${Buffer.from(token).toString("base64")}`);
            })(req, res, next);
        }
    );


}