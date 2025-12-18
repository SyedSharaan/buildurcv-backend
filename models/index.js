//Import the mongoose module
var mongoose = require('mongoose');

//Set up default mongoose connection
var mongoDB = 'mongodb+srv://expressapp:6CuSdR8ReB4qieF@buildyourcv.h27h0.mongodb.net/webapp?retryWrites=true&w=majority';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true });

//Get the default connection
var db = mongoose.connection;

//Bind connection to error event (to get notification of connection errors)
db.on('error', console.error.bind(console, 'MongoDB connection error:'));


const EmploymentSchema = require("./Employment")({ mongoose });
const IntroductionSchema = require("./Introduction")({ mongoose });
const KeyAssetSchema = require("./KeyAsset")({ mongoose });
const SchoolingSchema = require("./Schooling")({ mongoose });
const SkillSchema = require("./Skill")({ mongoose });
const SocialAccountsSchema = require("./SocialAccounts")({ mongoose });
const AchievementSchema = require("./Achievement")({ mongoose });
const ResumeSchema = require("./Resume")({ mongoose, EmploymentSchema, IntroductionSchema, KeyAssetSchema, SchoolingSchema, SkillSchema, SocialAccountsSchema, AchievementSchema });
const SubscriptionSchema = require("./Subscription")({ mongoose });

const UserSchema = require('./User')({ mongoose, ResumeSchema, SubscriptionSchema });
const PostSchema = require('./Post')({ mongoose });

// get the models
let User = mongoose.model('User', UserSchema);
let Post = mongoose.model('Post', PostSchema);
let Resume = mongoose.model('Resume', ResumeSchema);
let Subscription = mongoose.model("Subscription", SubscriptionSchema);


module.exports = {
    db,
    User,
    Post,
    Resume,
    Subscription,
    ObjectId: mongoose.Types.ObjectId,
};