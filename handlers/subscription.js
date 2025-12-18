const moment = require("moment");

const DefaultSubscription = {
    subscriptionId: 1,
    title: "title",
    price: "Free",
    charge: 0,
    duration: "Lifetime",
    downloads: 1,
    templates: [
        "imperial-red",
        "orange-breeze"
    ],
    paymentId: "",
}

const checkIsSubValid = (subscription) => {
    if (subscription.endDate !== undefined) {
        let formattedEndDate = moment(subscription.endDate, "YYYY-MM-DD").format("YYYY-MM-DD");
        let formattedCurrentDate = moment().format("YYYY-MM-DD");
        if (moment(formattedCurrentDate).isSameOrBefore(formattedEndDate)) {
            return subscription;
        }
        else {
            return DefaultSubscription;
        }
    }
    else {
        return DefaultSubscription;
    }
}

module.exports = { DefaultSubscription, checkIsSubValid };