module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        title: { type: String, required: [true, "Key Asset can't be empty."] },
        grip: { type: Number, default: 0 }
    });
};
