const Yup = require("yup");

module.exports = {
    skills: Yup.array()
        .required("Required")
        .min(2, "Please add at least 2 skills.")
        .max(10, "Skills can't be more than 10.")
        .of(
            Yup.object().shape({
                title: Yup.string()
                    .min(2, 'Skill Title Too Short')
                    .max(50, 'Skill Title Too Long')
                    .required("Skill Title Required"),
                grip: Yup.number()
                    .min(0.5, "Grip can be from 0.5 to 5")
                    .max(5, "Grip can be from 0.5 to 5")
                    .when("title", (title, schema) => (title && title.length) ? schema.required(`${title} Skill Grip is missing`) : schema.required(`Skill Grip is required`))
            })
        ),
    keyAssets: Yup.array()
        .required("Required")
        .min(2, "Please add at least 2 KeyAssets.")
        .max(10, "Key Assets can't be more than 10.")
        .of(
            Yup.object().shape({
                title: Yup.string()
                    .min(2, 'KeyAsset Title Too Short')
                    .max(50, 'KeyAsset Title Too Long')
                    .required("KeyAsset Title Required"),
            })
        ),
    languages: Yup.array()
        .required("Required")
        .min(1, "Please add at least 1 language.")
        .max(5, "You can't add more than 5 languages.")
        .of(
            Yup.object().shape({
                title: Yup.string()
                    .min(2, 'Language Title Too Short')
                    .max(50, 'Language Title Too Long')
                    .required("Language Title Required"),
                level: Yup.string()
                    .when("title", (title, schema) => (title && title.length) ? schema.required(`${title} Language Level is missing`) : schema.required(`Language Level is required`))
            })
        ),
    achievements: Yup.array()
        .max(10, "Achievements can't be more than 10.")
        .of(
            Yup.object().shape({
                title: Yup.string()
                    .min(2, 'Achievement Title Too Short')
                    .max(50, 'Achievement Title Too Long')
                    .required("Achievement Title Required"),
                company: Yup.string(),
                details: Yup.string(),

            })
        ),
};