var express = require('express');
var router = express.Router();
const { validationResult, checkSchema } = require('express-validator');
const { validatorErrorsFilter } = require('../controllers/site');
const UserController = require('../controllers/userController');
var { User } = require("../models");
const { loginSchema, forgotPassSchema, userSchema, changePassSchema } = require("../validators/user");
const passwordGenerator = require('generate-password');
const { sendEmail } = require('../controllers/email');
const authentication = require('../controllers/authentication');


const urlParse = (req, url) => {
  return `${process.env.FRONT_END_URL}${url}`;
}

/* GET users listing. */
router
  .post(
    '/changePassword',
    checkSchema(changePassSchema),
    validatorErrorsFilter,
    authentication.verifyToken,
    (req, res) => {
      (new Promise((resolve, reject) => {

        User.findOne({ _id: req.auth.user._id })
          .then(async (user) => {
            if (!user) {
              return reject("User not found");
            }

            let oldPass = req.body.currentPassword || '00998';
            let result = await UserController.compare(oldPass, user.password).catch(err => {
              return reject("Something went wrong")
            });

            if (!result)
              return reject("Wrong Old Password Entered.");

            // hash password
            let hashedPass = await UserController.encryptPassword(req.body.newPassword);
            // update the password
            user.password = hashedPass;

            user.save()
              .then(resolve)
              .catch(reject);
          })
      })).then(() => {
        res.status(200).json({ success: true, msg: "Password Changed Successfully." });
      }).catch(err => {
        console.log(err);
        res.status(500).json({ error: true, msg: err.toString() });
      })
    }
  )

  .post(
    '/forgotPass/:email',
    checkSchema(forgotPassSchema),
    validatorErrorsFilter,
    (req, res) => {
      (new Promise((resolve, reject) => {
        User.findOne({
          email: req.params.email
        }).then((user) => {
          if (user) {

            // generate aactivation code
            let code = passwordGenerator.generate({
              length: 32,
              numbers: true
            });

            user.activationCode = code;
            user.activationCodeExpiry = (new Date()).setDate((new Date()).getDate() + 1);

            user.save().then(() => {
              // send the email
              sendEmail({
                to: user.email,
                subject: "Reset Password | Build Your CV",
                messageHTML: `
                  Hi ${user.name},
                  Greetings.
                  We have recieved a request to reset your password on BuildYourCv.
                  Please follow the link to reset the password.
                  <a href="${urlParse(req, '/resetPassword/' + code)}">${urlParse(req, '/resetPassword/' + code)}</a>

                  The link will expire after 24 hours.
                  If you did not ask to reset the password for the account then you can ignore this email.
              `
              }).then(() => {
                resolve();
              }).catch(err => {
                console.log(err);
                return reject("Something went wrong sending email. Please try again later.")
              })
            }).catch(reject);
          } else {
            resolve();
          }
        })
      })).then(() => {
        res.status(200).json({ success: true, msg: "Email sent to reset pass if registered on site." });
      }).catch(err => {
        console.log(err);
        res.status(500).json({ error: true, msg: err.toString() });
      })
    }
  )


  .post(
    '/resetPassword/:token',
    checkSchema(changePassSchema),
    validatorErrorsFilter,
    (req, res) => {
      (new Promise(async (resolve, reject) => {
        let user = await User.findOne({
          activationCode: req.params.token,
          activationCodeExpiry: {
            $gte: new Date()
          }
        }).catch(reject);

        if (user) {
          //change password
          let encryptedPass = await UserController.encryptPassword(req.body.newPassword || '598');

          user.password = encryptedPass;
          user.activationCode = null;
          user.activationCodeExpiry = null;

          user.save().then(() => {
            resolve("Changed Password");
          })
            .catch(reject);
        } else {
          reject("Token expired.");
        }
      })).then(() => {
        res.status(200).json({ success: true, msg: "Password Changed Successfully." });
      }).catch(err => {
        console.error(err);
        res.status(500).json({ error: true, msg: err.toString() });
      })
    }
  )

  .post(
    '/verifyResetToken/:token',
    (req, res) => {
      (new Promise(async (resolve, reject) => {

        let today

        let user = await User.findOne({
          activationCode: req.params.token,
          activationCodeExpiry: {
            $gte: (new Date()).toISOString()
          }
        }).catch(reject);
        if (user) {
          resolve();
        } else {
          reject("Token expired.");
        }
      })).then(() => {
        res.status(200).json({ success: true, msg: "Token Verified." });
      }).catch(err => {
        console.error(err);
        res.status(500).json({ error: true, msg: err.toString() });
      })
    }
  )


  .get('/me/cv-list', authentication.verifyToken, (req, res) => {
    User.findOne({
      _id: req.auth.user._id
    }).then((u) => {
      if (u) {
        res.json(u.resumes);
      } else {
        throw new Error("User not founds");
      }
    }).catch(err => {
      console.log(err);
      res.status(500).json({ error: true, msg: err.toString() });
    })
  })

  // get logged in user
  .get('/me', authentication.verifyToken, (req, res) => {
    User.findOne({
      _id: req.auth.user._id
    }).then((u) => {
      if (u) {
        u = JSON.parse(JSON.stringify(u));
        u.password = (u.password || '').replace(/./ig, '*');
        delete (u.resumes);
        res.json(u);
      } else {
        throw new Error("User not founds");
      }
    }).catch(err => {
      console.log(err);
      res.status(500).json({ error: true, msg: err.toString() });
    })
  })

  // get logged in user
  .put('/me', authentication.verifyToken, (req, res) => {
    User.findOne({ _id: req.auth.user._id }).then((user) => {
      if (user) {
        user.name = req.body.name || '';
        user.save().then(() => {
          res.json(user);
        }).catch(err => {
          console.log(err);
          res.status(500).json({ error: true, msg: err.toString() });
        })
      } else {
        throw new Error("User not found");
      }
    }).catch(err => {
      res.status(500).json({ error: true, msg: err.toString() });
    })
  })

  .post(
    '/create-admin-account',
    checkSchema(loginSchema),
    (req, res) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      // check if there is any account in database
      try {
        User.findOne({ suspended: false, role: 2 }).then(user => {
          if (!user) {
            let newUser = {
              name: req.body.name || 'Unnamed',
              password: req.body.password,
              email: req.body.email,
              role: 2,
              suspended: false
            }
            UserController.create(newUser, 2).then((user) => {
              res.json(user);
            }).catch(err => {
              res.status(500).json({ msg: err.toString() });
            })
          } else {
            throw new Error("Admin already exists");
          }
        }).catch(err => {
          res.status(500).send(err.toString());
        });
      } catch (err) {
        console.log(err);
      }
    }
  )

  .post(
    '/register',
    checkSchema(userSchema),
    validatorErrorsFilter,
    (req, res) => {
      (new Promise((resolve, reject) => {
        UserController.create({ ...req.body })
          .then(resolve)
          .catch(reject);
      })).then(() => {
        res.status(200).json({ success: true, msg: "Registration Successfull" });
      }).catch(err => {
        console.error(err);
        res.status(500).json({ error: true, msg: err.toString() });
      });
    }
  )

  .get('/currentUser', authentication.verifyToken, function (req, res, next) {

    (new Promise(async (resolve, reject) => {
        User.findOne({ _id: req.auth.user._id, suspended: false }).then(user => {
            if (!user) {
                return reject("User not found or has been suspended !");
            }

            resolve(user);
        }).catch(reject)

    })).then((user) => {
        res.status(200).json(JSON.parse(JSON.stringify(user)));
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })
});


module.exports = router;
