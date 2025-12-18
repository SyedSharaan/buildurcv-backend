var express = require('express');
const { Post } = require('../models');
var router = express.Router();
const UserController = require("../controllers/userController");
const authentication = require("../controllers/authentication");
const multer = require('multer');
var path = require('path')


var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads')
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
})

var upload = multer({ storage: storage });


router.get('/', function (req, res, next) {
  // return all the posts
  let limit = req.query.limit && Number(req.query.limit) > 0 ? Number(req.query.limit) : false;
  let p;
  if (limit) {
    p = Post.find({ draft: false }).limit(limit).sort({ 'updatedAt': -1 });
  } else {
    p = Post.find({ draft: false }).sort({ 'updatedAt': -1 });
  }

  p.then(p => {
    if (p) {
      let posts = JSON.parse(JSON.stringify(p));
      posts = posts.map(p => {
        delete (p.content);
        return p;
      })
      res.json({ data: posts });
    } else {
      res.json({ data: [] });
    }
  })
})

  .get('/:id', function (req, res, next) {
    Post.findOne({ _id: req.params.id }).then(p => {
      if (p) {
        res.json(JSON.parse(JSON.stringify(p)));
      } else {
        res.status(404).send("Not Found");
      }
    })
  })

  .post('/', authentication.verifyToken, UserController.isAdmin, function (req, res, next) {


    let newPost = new Post({
      title: req.body.title || '',
      excerpt: req.body.excerpt || '',
      content: req.body.content || '',
      imageUrl: req.body.imageUrl || ''
    });

    newPost.save().then((newPost) => {
      res.status(200).json(JSON.parse(JSON.stringify(newPost)));
    })
  })

  .post('/image', authentication.verifyToken, UserController.isAdmin, upload.single('image'), function (req, res, next) {
    const file = req.file;
    if (!file) {
      return res.status(400).send("File not attached !");
    }

    res.send({
      success: true,
      data: {
        originalName: file.originalname,
        link: `${process.env.APP_URL}/${file.path.replace('public/', '/')}`,
        name: file.name,
        mimetype: file.mimetype
      }
    });
  })


  .put('/:id', authentication.verifyToken, UserController.isAdmin, function (req, res, next) {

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


router.delete('/:id', authentication.verifyToken, UserController.isAdmin, function (req, res, next) {
  Post.findByIdAndRemove(req.params.id).then(() => {
    res.status(200).send("Removed Successfully.");
  }).catch(err => {
    res.status(500).send(err.toString());
  })
});


module.exports = router;
