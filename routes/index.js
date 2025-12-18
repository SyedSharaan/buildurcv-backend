var express = require('express');
const { sendEmail } = require('../controllers/email');
const { User } = require('../models');
var router = express.Router();
const { validateResource, contactSchema } = require("../validationSchemas");
const { Buffer } = require("buffer");


/* GET home page. */
// router.get('/', function (req, res, next) {
//   res.render('index', { title: 'Build Your CV' });
// });

router.post('/contact', validateResource(contactSchema), function (req, res, next) {
  sendEmail({
    to: process.env.CONTACT_EMAIL,
    subject: `BuildUrCV : ${req.body.reason}`,
    messageHTML: `
        
        ${req.body.message}

        \n

        Message Sent By: ${req.body.name} (${req.body.email})

        \n
    `,
    message: req.body.message
  }).then(() => {
    res.send(`Thank you for your feedback`)
  }).catch(err => {
    res.status(500).send(err);
  });
});


router.get('/verifyEmail/:token', (req, res) => {
  (new Promise(async (resolve, reject) => {
    let user = await User.findOne({
      activationCode: req.params.token,
      activationCodeExpiry: {
        $gte: new Date()
      }
    }).catch(reject);

    if (user) {
      user.activationCode = null;
      user.activationCodeExpiry = null;
      user.emailVerified = true;

      user.save().then(() => {
        resolve("Email Verified Successfully !");
      })
        .catch(reject);
    } else {
      reject("The link has been expired. Please try to generate a new one by signing in.");
    }
  })).then((msg) => {
    res.write('<html>');
    res.write('<body>');
    res.write('<p>Email verified successfully. You will be shortly redirected to the login page. <br /> Click <a href="/login">Here</a> if you are not redirected wihin 5 seconds.</p>');
    res.write('</body>');
    res.write('<script>');
    res.write(`setTimeout(() => {window.location = '${process.env.FRONT_END_URL}/login';}, 5000)`);
    res.write('</script>');
    res.write('</html>');
    res.end();
  }).catch(err => {
    console.error(err);
    res.redirect(`/error?m=${Buffer.from(err.toString()).toString("base64")}`);
  });
});

module.exports = router;
