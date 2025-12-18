
const jwt = require('jsonwebtoken');
const expressJWT = require("express-jwt");
const { Buffer } = require("buffer");

module.exports = {
    initialize: (app) => {
        require("./local")(app);
        require("./google")(app);
        require("./facebook")(app);
    },
    generateTokenResponse: (_user, loginSource = 'local') => {
        // user info to be included in jwt
        const user = {
            ...(loginSource === 'local' && _user),
            _id: _user._id,
            facebookId: _user.facebookId,
            googleId: _user.googleId,
            name: _user.name,
            email: _user.email,
            role: _user.role,
            loginSource
        };

        return {
            token: `Bearer ${jwt.sign({ user }, process.env.JWT_SECRET, { expiresIn: '3h' })}`,
            user: user
        };
    },
    verifyToken: (req, res, next) => {
        return expressJWT({ secret: process.env.JWT_SECRET, algorithms: ['HS256'], requestProperty: 'auth' })(req, res, next);
    },

    tokenToHeaders: (req, res, next) => {
        let t = Buffer.from((req.query.t || ''), 'base64').toString('ascii');
        if (!t) {
            return res.status(401).send("Forbidden Unauthorized access.");
        }
        req.headers.authorization = t;
        next();
    }
}