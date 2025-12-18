module.exports = function ({ mongoose, EmploymentSchema, IntroductionSchema, SchoolingSchema, SkillSchema, KeyAssetSchema, SocialAccountsSchema, AchievementSchema }) {
    return new mongoose.Schema({
        title: { type: String },
        intro: { type: IntroductionSchema, default: {} },
        employments: [EmploymentSchema],
        educations: [SchoolingSchema],
        skills: [SkillSchema],
        keyAssets: [KeyAssetSchema],
        languages: [Object],
        achievements: [AchievementSchema],
        socialAccounts: { type: SocialAccountsSchema },
        template: { type: String }
    }, { timestamps: true });
};
