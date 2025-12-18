const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const UserController = require("../userController");
const { checkSchema } = require('express-validator');
const { validatorErrorsFilter } = require('../site');
const { loginSchema } = require("../../validators/user");
const { generateTokenResponse } = require("./index");
const { sendEmail } = require("../email");
const passwordGenerator = require('generate-password');
const { User } = require("../../models");
const { DefaultSubscription, checkIsSubValid } = require("../../handlers/subscription");

const urlParse = (url) => {
    return `${process.env.APP_URL}${url}`;
}

module.exports = (app) => {
    app.use(passport.initialize());

    passport.use(new LocalStrategy({
        usernameField: 'email',
        passwordField: 'password'
    }, (email, password, done) => {
        UserController.authenticate(email, password).then(async (user) => {
            // check for the email verification
            if (user.emailVerified) {
                done(null, user);
            } else {

                // generate aactivation code
                let code = passwordGenerator.generate({
                    length: 32,
                    numbers: true
                });


                // update user

                try {
                    console.log("getting by id", user._id);
                    let u_ = await User.findOne({ _id: user._id });
                    if (!u_) {
                        console.log("I am not there");
                        return done("Something went wrong.");
                    }

                    u_.activationCode = code;
                    u_.activationCodeExpiry = (new Date()).setDate((new Date()).getDate() + 1);

                    u_.save().then(() => {
                        // send email
                        sendEmail({
                            to: user.email,
                            subject: "Verify your email address | buildurcv.com",
                            messageHTML: `
                                    Hi ${user.name},
                                    Greetings.
                                    We have recieved a signup request from your email on BuildYourCv.
                                    Please follow the link to Verify the email with us.
                                    <a href="${urlParse('/app/verifyEmail/' + code)}">${urlParse('/app/verifyEmail/' + code)}</a>
                
                                    The link will expire after 24 hours.
                                    If you did not signup on <a href="https://buildurcv.com">buildurcv.com</a> then you can ignore this email.
                            `,
                        }).then(() => {
                            return done(`
                                An email has been sent to your account. Please check it to verify your account.
                            `);
                        }).catch(err => {
                            return done(`
                                Could not send the verification email at the moment. Please try again later.
                            `);
                        })
                    }).catch(err => {
                        console.log(err);
                        return done(`Something went wrong. Please try again later.`);
                    })
                } catch (err) {
                    return done(err);
                }
            }

        }).catch(err => {
            done(err);
        })
    }));

    passport.serializeUser((user, done) => {
        done(null, user);
    });
    passport.deserializeUser(function (id, done) {
        done(err, id);
    });

    app.post('/app/users/login',
        checkSchema(loginSchema),
        validatorErrorsFilter,
        (req, res, next) => {
            passport.authenticate('local', {
                session: false,
                failureMessage: 'ffff'
            }, (err, user) => {
                if (err) {
                    return res.status(400).json({ error: true, msg: err.toString() });
                }
                User.findOne({ email: user.email }).then(userObj => {
                    if (userObj) {
                        if (userObj.subscription) {
                            let subObj = checkIsSubValid(userObj.subscription);
                            userObj.subscription = subObj;
                        }
                        else {
                            userObj.subscription = DefaultSubscription;
                        }
                        userObj.save().then((userObj) => {
                            res.json(generateTokenResponse(userObj._doc));
                        });
                    }
                });
            })(req, res, next);
        });

    // app.get(
    //     '/app/auth/logout',
    //     (req, res) => {
    //         req.session = null;
    //         res.redirect(`${process.env.FRONT_END_URL}/`)
    //     }
    // );
}