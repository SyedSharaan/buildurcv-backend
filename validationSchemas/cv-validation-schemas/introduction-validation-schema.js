const Yup = require("yup");

module.exports = Yup.object().shape({
    firstName: Yup.string()
        .min(2, 'First Name Too Short')
        .max(50, 'First Name Too Long')
        .required('Required'),
    lastName: Yup.string()
        .min(2, 'Last Name Too Short')
        .max(50, 'Last Name Too Long'),
    profession: Yup.string()
        .min(2, 'Profession Too Short')
        .max(50, 'Profession Too Long')
        .required("required"),
    objective: Yup.string()
        .min(2, 'Objective Too Short')
        .max(250, 'Objective Too Long')
        .required("required"),
    phone: Yup.string()
        .min(2, 'Phone Too Short')
        .max(15, 'Phone Too Long')
        .required("required"),
    email: Yup.string()
        .email('Invalid email')
        .required("required"),
});