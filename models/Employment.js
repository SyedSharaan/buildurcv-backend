function EmploymentSchema({ mongoose }) {
    return new mongoose.Schema({
        jobTitle: {
            type: String,
            required: [true, "Job Title is required."]
        },
        employer: { type: String },
        country: { type: Object },
        city: { type: String },
        state: { type: String },
        description: { type: String },
        startDate: { type: Date },
        endDate: { type: Date },
        currentEmployment: { Type: Boolean, default: false }
    });
};


module.exports = EmploymentSchema;