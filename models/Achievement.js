module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        title: { type: String, required: [true, "Achievements can't be empty."] },
        details: { type: String },
        company: { type: String },
    });
};
