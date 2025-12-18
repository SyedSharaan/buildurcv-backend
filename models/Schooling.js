module.exports = function ({ mongoose }) {
    return new mongoose.Schema({
        schoolName: { type: String, required: [true, "School name is required."] },
        degree: { type: String, required: [true, "Degree title is required."] },
        location: { type: String },
        field: { type: String },
        details: { type: String },
        startDate: { type: Date },
        endDate: { type: Date },
        currentSchool: { Type: Boolean, default: false }
    });
};
