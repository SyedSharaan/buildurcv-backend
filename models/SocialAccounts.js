module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        facebook: { type: String },
        twitter: { type: String },
        linkedIn: { type: String },
        twitter: { type: String },
        github: { type: String },
    });
};
