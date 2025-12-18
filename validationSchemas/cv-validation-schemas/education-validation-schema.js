const Yup = require("yup");


module.exports = Yup.object().shape({
    schoolName: Yup.string()
        .min(2, 'School Name Too Short')
        .max(50, 'School Name Too Long')
        .required('Required'),
    degree: Yup.string()
        .min(2, 'Degree Name Too Short')
        .max(50, 'Degree Name Too Long')
        .required('Required'),
    startDate: Yup.date().required("Required").default(() => new Date()),
    endDate: Yup.date().min(
        Yup.ref('startDate'),
        "end date can't be before start date"
    )
});