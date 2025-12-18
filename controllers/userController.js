const bcrypt = require('bcrypt');
const saltRounds = 10;
const { User } = require("../models");
const jwt = require('express-jwt');
const { DefaultSubscription } = require("../handlers/subscription");


module.exports = {
    // authenticate
    authenticate: (email, password) => {
        return new Promise((res, rej) => {
            User.findOne({
                email,
                suspended: false
            }).then(user => {

                if (!user)
                    rej("Invalid Email or the account associated to the email has been suspended.")

                user = JSON.parse(JSON.stringify(user));
                bcrypt.compare(password, user.password).then(matched => {
                    if (matched) {
                        res({ ...user, password: null });
                    } else {
                        rej("Wrong Password Entered.")
                    }
                })
            }).catch(err => {
                rej(err);
            })
        })
    },

    create: (user, role = 1) => {
        return new Promise((res, rej) => {
            bcrypt.hash((user.password || 'n'), saltRounds).then(password => {
                let newUser = new User({
                    name: user.name,
                    email: user.email,
                    password,
                    role: role,
                    suspended: false,
                    subscription: DefaultSubscription
                });

                newUser.save().then(res).catch(err => {
                    rej(err.code && err.code === 11000 ? 'Email already exists !' : err);
                })
            });
        });
    },

    compare: (password, realPassword) => {
        return bcrypt.compare(password, realPassword);
    },

    encryptPassword: (password) => {
        return bcrypt.hash(password, saltRounds);
    },


    isAdmin: (req, res, next) => {
        if (req.auth.user.role === 2) {
            return next()
        }
        res.status(402).json({ error: true, msg: "Permission denied to access resource." });
    },

}