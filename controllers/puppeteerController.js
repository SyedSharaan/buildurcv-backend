const puppeteer = require('puppeteer');
const { User } = require("../models");
const { Buffer } = require("buffer");
const { DefaultSubscription } = require("../handlers/subscription");


const sleep = (time) => new Promise((acc) => setTimeout(acc, time));

const printPdf = async (req, res, next) => {
    (new Promise((resolve, reject) => {
        // validate user and cv here
        let id = req.params.id;
        User.findOne({ _id: req.auth.user._id, suspended: false }).then(async user => {
            if (!user) {
                return reject("User not found or has been suspended !");
            }

            if (user.subscription.hasOwnProperty("downloads")) {
                if (user.subscription.downloads === null) {
                    user.downloads = user.downloads + 1;
                }
                else {
                    user.downloads = 1;
                }
            }
            else {
                if (user.subscription.subscriptionId === DefaultSubscription.subscriptionId) {
                    user.subscription = DefaultSubscription;
                    user.downloads = 1;
                }
                else {
                    user.subscription.downloads = null;
                    user.downloads = user.downloads + 1;
                }
            }
            user.save()

            let resume = user.resumes.find(c => c._id == id);
            if (!resume) {
                return reject("Cv could not be found !");
            }

            const browser = await puppeteer.launch({
                args: ['--no-sandbox'],
                headless: true
            });

            const page = await browser.newPage();

            page.setViewport({
                width: 1920,
                height: 1080
            });

            await page.goto(`${process.env.FRONT_END_URL}/cv-preview/${id}?t=${Buffer.from(req.headers.authorization).toString("base64")}`, {
                waitUntil: 'networkidle2'
            });


            await sleep(3000);

            const pdfFile = await page.pdf({
                // format: 'A4',
                printBackground: true
            });

            await browser.close();
            resolve(pdfFile);
        }).catch(reject)
    })).then((pdfFile) => {
        req.locals = req.locals || {};
        req.locals.pdfFile = pdfFile;
        next();
    }).catch(err => {
        console.log(err);
        res.status(500).send(err);
    })

};

module.exports = {
    cvToPdf: printPdf
}



