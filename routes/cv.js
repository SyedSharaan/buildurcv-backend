var express = require('express');
const { User, Resume, ObjectId } = require('../models');
var router = express.Router();
const UserController = require("../controllers/userController");
const puppeteerController = require("../controllers/puppeteerController");
const authentication = require("../controllers/authentication");
const yup = require("yup");
const CvSchema = require("../validationSchemas/cv-validation-schemas");

router.get('/:id/download', authentication.tokenToHeaders, authentication.verifyToken, puppeteerController.cvToPdf, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        res.set('Content-disposition', 'attachment; filename=' + `${req.params.id}-buildurcv-com.pdf`);
        res.send(req.locals.pdfFile);
        resolve();
    })).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});


router.get('/:id', authentication.verifyToken, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        let id = req.params.id;
        User.findOne({ _id: req.auth.user._id, suspended: false }).then(user => {
            if (!user) {
                return reject("User not found or has been suspended !");
            }

            let resume = user.resumes.find(c => c._id == id);
            if (!resume) {
                return reject("Cv could not be found !");
            }

            resolve(resume);
        }).catch(reject)

    })).then((cv) => {
        res.status(200).json(JSON.parse(JSON.stringify(cv)));
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })


    Post.findOne({ _id: req.params.id }).then(p => {
        if (p) {
            p.title = req.body.title || '';
            p.excerpt = req.body.excerpt || '';
            p.content = req.body.content || '';
            p.imageUrl = req.body.imageUrl || '';
            p.save().then(() => {
                res.json(JSON.parse(JSON.stringify(p)));
            });
        } else {
            res.status(404).send("Post Not Found");
        }
    })
});

router.post('/', authentication.verifyToken, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        // verify the schemas for the CV

        CvSchema.validate(req.body).then((isValid) => {
            console.log("isValid", isValid);
            let newId = new ObjectId();
            let newCV = new Resume({ ...req.body, _id: newId });
            User.findOne({ _id: req.auth.user._id, suspended: false }).then(user => {
                if (!user) {
                    return reject("User not found or has been suspended !");
                }
                user.resumes.push(newCV);
                user.save().then((resp) => {
                    resolve({ ...(newCV._doc) });
                }).catch(reject);
            }).catch(reject)
        }).catch(reject);
    })).then((cv) => {
        res.status(200).json(JSON.parse(JSON.stringify(cv)));
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});

router.put('/:id', authentication.verifyToken, function (req, res, next) {
    (new Promise(async (resolve, reject) => {
        let id = req.params.id;
        User.findOne({ _id: req.auth.user._id, suspended: false }).then(user => {
            if (!user) {
                return reject("User not found or has been suspended !");
            }

            let cv = user.resumes.id(id);
            if (!cv) {
                return reject("Cv Not Found !");
            }

            // validate the CV Schema
            CvSchema.validate(req.body).then((isValid) => {
                console.log("isValid", isValid)
                Object.assign(cv, { ...req.body }, { _id: id });

                user.save().then((resp) => {
                    resolve({ ...(cv) });
                }).catch(reject);
            }).catch(reject);
        }).catch(reject)
    })).then((cv) => {
        res.status(200).json(JSON.parse(JSON.stringify(cv)));
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});


router.delete('/:id', authentication.verifyToken, function (req, res, next) {
    (new Promise(async (resolve, reject) => {
        User.updateOne(
            { 'resumes._id': ObjectId(req.params.id) },
            { $pull: { 'resumes': { '_id': ObjectId(req.params.id) } } }
        ).then(resolve)
            .catch(reject);
    })).then(() => {
        res.status(200).json({ success: true, msg: "Deleted Successfully !" });
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});


module.exports = router;
