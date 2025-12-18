const { DefaultSubscription } = require("../handlers/subscription");

module.exports = function ({ mongoose, ResumeSchema, SubscriptionSchema }) {
    return new mongoose.Schema({
        email: { type: String, unique: true },
        name: { type: String, required: [true, "Name is required."] },
        password: { type: String, },
        resumes: [ResumeSchema],
        suspended: { type: Boolean, default: false },
        role: { type: Number, default: 1 },
        facebookId: { type: String },
        facebookAccessToken: { type: String },
        facebookRefreshToken: { type: String },
        profileImage: { type: String },
        googleId: { type: String },
        googleAccessToken: { type: String },
        googleRefreshToken: { type: String },
        emailVerified: { type: Boolean, default: false },
        activationCode: { type: String },
        activationCodeExpiry: { type: Date },
        updatedAt: { type: Date, default: Date.now },
        isSubscribed: { type: Boolean, default: false },
        downloads: { type: Number, default: 0 },
        subscription: { type: SubscriptionSchema, default: DefaultSubscription },
    }, { timestamps: true });
};
