module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        firstName: { type: String, required: [true, "First Name is required."] },
        lastName: { type: String },
        profession: { type: String },
        country: { type: Object },
        city: { type: String },
        state: { type: String },
        zip: { type: String },
        phone: { type: String },
        email: { type: String },
        objective: { type: String }
    });
};
