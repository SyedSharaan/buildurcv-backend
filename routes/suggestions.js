var express = require('express');
const { User } = require('../models');
var router = express.Router();
const UserController = require("../controllers/userController");
const authentication = require("../controllers/authentication");
const multer = require('multer');
var path = require('path')


router.get('/job-title', authentication.verifyToken, function (req, res, next) {
  let q = req.query.q;
  User.aggregate([{
    "$unwind": "$resumes"
  },
  {
    "$unwind": "$resumes.employments"
  },
  {
    "$match": {
      "resumes.employments.jobTitle": {
        "$regex": q,
        "$options": "i"
      }
    }
  },
  {
    "$group": {
      "_id": null,
      "jobTitle": {
        "$addToSet": "$resumes.employments.jobTitle"
      }
    }
  },
  {
    "$project": {
      "_id": 0
    }
  },
  {
    "$limit": 7
  }
  ], (err, data) => {
    console.log(err);
    if (err || data.length == 0) {
      res.json([])
    } else {
      res.json(data[0].jobTitle)
    }
  })
})
module.exports = router;
