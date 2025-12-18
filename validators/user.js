
module.exports = {
    loginSchema: {
        email: {
            isEmail: {
                errorMessage: 'Invalid Email Entered.'
            },
            trim: true
        },
        password: {
            isLength: {
                options: { min: 6 },
                errorMessage: 'Password must be at least 6 characters long.'
            },
            trim: true
        }
    },

    forgotPassSchema: {
        email: {
            isEmail: {
                errorMessage: 'Invalid Email entered.'
            },
            trim: true
        }
    },

    changePassSchema: {
        newPassword: {
            isLength: {
                options: { min: 6 },
                errorMessage: 'Password must be at least 6 characters long.'
            },
            trim: true
        }
    },

    userSchema: {
        name: {
            isLength: {
                options: { min: 3 },
                errorMessage: 'Name should be minimum 3 chracters long.'
            },
            trim: true
        },
        email: {
            isEmail: {
                errorMessage: 'Invalid Email entered.'
            },
            trim: true
        },
        password: {
            isLength: {
                options: { min: 6 },
                errorMessage: 'Password should be minimum 6 chracters long.'
            },
            trim: true
        },
    }
}