const Yup = require("yup");

const IntroductionSchema = require("./introduction-validation-schema");
const EducationSchema = require("./education-validation-schema");
const EmploymentSchema = require("./employment-validation-schema");
const ExtraValidationSchema = require("./extras-validation-schema");

module.exports = Yup.object().shape({
    title: Yup.string()
        .min(2, 'Title Too Short')
        .max(50, 'Title Too Long')
        .required(),
    intro: IntroductionSchema,
    employments: Yup.array().of(EmploymentSchema),
    educations: Yup.array().of(EducationSchema),
    ...ExtraValidationSchema
});