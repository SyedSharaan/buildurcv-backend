const Yup = require("yup");


module.exports = Yup.object().shape({
    jobTitle: Yup.string()
        .min(10, 'Job Title Too Short')
        .max(500, 'Job Title Too Long')
        .required('Required'),
    employer: Yup.string()
        .min(2, 'Employer Name Too Short')
        .max(1000, 'Employer Name Too Long')
        .required('Required'),
    country: Yup.object()
        .nullable()
        .required('Required'),
    description: Yup.string()
        .required('Required'),
    startDate: Yup.date().required("Required").default(() => new Date()),
    endDate: Yup.date().min(
        Yup.ref('startDate'),
        "end date can't be before start date"
    )
});