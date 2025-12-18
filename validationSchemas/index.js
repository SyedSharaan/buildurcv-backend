module.exports = {
    validateResource: (resourceSchema) => async (req, res, next) => {
        const resource = req.body;
        try {
            // throws an error if not valid
            await resourceSchema.validate(resource);
            next();
        } catch (e) {
            res.status(400).json({ errors: { [e.path]: e.errors[0] } });
        }
    },
    contactSchema: require("./contact-schema")
}