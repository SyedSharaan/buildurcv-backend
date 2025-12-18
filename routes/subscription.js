var express = require('express');
const { User, Subscription, ObjectId } = require('../models');
var router = express.Router();
const authentication = require("../controllers/authentication");

router.get('/config/paypal', authentication.verifyToken, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        const PAYPAL_CLIENT_ID = process.env.PAYPAL_CLIENT_ID;
        resolve(PAYPAL_CLIENT_ID);
    })).then((cid) => {
        res.status(200).json(cid);
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});

router.post('/', authentication.verifyToken, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        let newId = new ObjectId();
        let newSubObj = new Subscription({ ...req.body, _id: newId });
        User.findOne({ _id: req.auth.user._id, suspended: false }).then(user => {
            if (!user) {
                return reject("User not found or has been suspended !");
            }
            user.subscription = newSubObj;
            user.save().then((resp) => {
                resolve({ ...(newSubObj._doc) });
            }).catch(reject);
        }).catch(reject)
    })).then((sub) => {
        res.status(200).json(JSON.parse(JSON.stringify(sub)));
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});

module.exports = router;