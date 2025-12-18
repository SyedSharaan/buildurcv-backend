module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        subscriptionId: { type: Number, default: 1, required: true },
        title: { type: String, required: true },
        price: { type: String, required: true },
        charge: { type: Number },
        duration: { type: String },
        downloads: { type: mongoose.Schema.Types.Mixed, default: 1 },
        templates: [{ type: String }],
        startDate: { type: Date },
        endDate: { type: Date },
        paymentId: { type: String },
        updatedAt: { type: Date, default: Date.now },
    }, { timestamps: true });
};
