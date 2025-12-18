module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        title: { type: String, required: [true, "Skills are required."] },
        grip: { type: Number, default: 1 }
    });
};
