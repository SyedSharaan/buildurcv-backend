const yup = require("yup");

const schema = yup.object({
    email: yup
        .string('Enter your email.')
        .email('Enter a valid email.')
        .required('Email is required.')
        .defined("Email can't be empty."),
    name: yup
        .string('Enter your Name.')
        .min(3, 'Name should be of minimum 3 characters length.')
        .max(15, 'Name should be of maximum 15 characters length.')
        .required('Name is required.'),
    message: yup
        .string('Enter Your Message.')
        .min(10, 'Message have to be atleast 10 chracters long.')
        .max(500, 'Message Cannot be more than 500 chracters.')
        .required('Message is required.'),
    reason: yup
        .string('Reason.')
        .required('Reason is required.'),
});

module.exports = schema;