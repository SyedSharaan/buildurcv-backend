module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        title: { type: String, required: [true, "Post title is required."] },
        content: { type: String },
        excerpt: { type: String },
        imageUrl: { type: String },
        user_id: mongoose.Schema.Types.ObjectId,
        draft: { type: Boolean, default: false },
        updatedAt: { type: Date, default: Date.now }
    }, { timestamps: true });
};