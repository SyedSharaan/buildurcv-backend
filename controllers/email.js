
module.exports = {
    sendEmail: ({ to, subject, messageHTML, messageTEXT }) => {
        return new Promise((resolve, reject) => {
            // resolve();
            console.log(process.env.SENDGRID_API_KEY);
            const sgMail = require('@sendgrid/mail');
            sgMail.setApiKey(process.env.SENDGRID_API_KEY);
            sgMail
                .send({
                    to,
                    from: "admin@buildurcv.com",
                    subject,
                    text: messageTEXT || messageHTML,
                    html: attachTemplate(messageHTML, process.env.FRONT_END_URL),
                })
                .then(() => {
                    resolve();
                }).catch((error) => {
                    console.error(error);
                    if (error.response) {
                        console.error(error.response.body)
                    }
                    reject(error);
                });

        });
    }
}


const attachTemplate = (content, baseURL) => {
    return `
    <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BuildUrCv</title>
        </head>

        <body>

            <table class="main-body"
                style="box-sizing: border-box; min-height: 150px; padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px; width: 100%; height: 100%; background-color: rgb(234, 236, 237);"
                width="100%" height="100%" bgcolor="rgb(234, 236, 237)">
                <tbody style="box-sizing: border-box;">
                    <tr class="row" style="box-sizing: border-box; vertical-align: top;" valign="top">
                        <td class="main-body-cell" style="box-sizing: border-box;">
                            <table class="container"
                                style="box-sizing: border-box; font-family: Helvetica, serif; min-height: 150px; padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px; margin-top: auto; margin-right: auto; margin-bottom: auto; margin-left: auto; height: 0px; width: 90%; max-width: 550px; background-color: #ffffff;"
                                width="90%" height="0" bgcolor="#ffffff">
                                <tbody style="box-sizing: border-box;">
                                    <tr style="box-sizing: border-box;">
                                        <td class="container-cell"
                                            style="box-sizing: border-box; vertical-align: top; font-size: medium; padding-bottom: 50px;"
                                            valign="top">
                                            <table class="c1766"
                                                style="box-sizing: border-box; margin-top: 0px; margin-right: auto; margin-bottom: 10px; margin-left: 0px; padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px; width: 100%; min-height: 30px;"
                                                width="100%">
                                                <tbody style="box-sizing: border-box;">
                                                    <tr style="box-sizing: border-box;">
                                                        <td class="cell c1769" style="box-sizing: border-box; width: 8%;"
                                                            width="11%">
                                                            <img src="${baseURL}/logo192.png"
                                                                class="c926"
                                                                style="box-sizing: border-box; color: rgb(158, 83, 129); width: 100%; font-size: 50px;">
                                                        </td>
                                                        <td class="cell c1776"
                                                            style="box-sizing: border-box; width: 70%; vertical-align: middle;"
                                                            width="70%" valign="middle">
                                                            <table id="i6jbpx"
                                                                style="box-sizing: border-box; height: auto; margin: 0 auto 10px auto; padding: 15px 5px 5px 5px; width: 100%;"
                                                                width="100%">
                                                                <tbody style="box-sizing: border-box;">
                                                                    <tr style="box-sizing: border-box;">
                                                                        <td id="ikytq6"
                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 0; width: 50%; height: auto;"
                                                                            width="50%" valign="top">
                                                                            <div class="c1144"
                                                                                style="box-sizing: border-box; padding-top: 10px; padding-right: 10px; padding-bottom: 10px; padding-left: 10px; font-size: 17px; font-weight: 700; color: #c64756;">
                                                                                <span
                                                                                    style="box-sizing: border-box; font-size: 24px;"><strong
                                                                                        style="box-sizing: border-box;">BuildUrCv<br
                                                                                            style="box-sizing: border-box;"></strong></span>
                                                                            </div>
                                                                        </td>
                                                                        <td id="i1flmw"
                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 15px 0 0 0; width: 50%; height: auto; text-align: right;"
                                                                            width="50%" valign="top" align="right">
                                                                            <a id="ioabkh"
                                                                                href="${baseURL}"
                                                                                style="box-sizing: border-box; color: white; background-color: #c64756; padding: 10px 20px 10px 20px; text-align: center; margin: 0 0 0 0;">Login</a>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                            <table class="card"
                                                style="box-sizing: border-box; padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px; margin-bottom: 20px; width: 100%;"
                                                width="100%" height="0">
                                                <tbody style="box-sizing: border-box;">
                                                    <tr style="box-sizing: border-box;">
                                                        <td class="card-cell"
                                                            style="box-sizing: border-box; background-color: rgb(255, 255, 255); overflow-x: hidden; overflow-y: hidden; border-top-left-radius: 3px; border-top-right-radius: 3px; border-bottom-right-radius: 3px; border-bottom-left-radius: 3px; padding-top: 0px; padding-right: 0px; padding-bottom: 0px; padding-left: 0px; text-align: center;"
                                                            bgcolor="rgb(255, 255, 255)" align="center">
                                                            <table class="table100 c1357"
                                                                style="box-sizing: border-box; width: 100%;  padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px; margin-top: 0px; margin-right: 0px; margin-bottom: 0px; margin-left: 0px; border-collapse: collapse;"
                                                                width="100%" height="0">
                                                                <tbody style="box-sizing: border-box;">
                                                                    <tr style="box-sizing: border-box;">
                                                                        <td class="card-content"
                                                                            style="font-size: 15px !important;line-height: 1.5; box-sizing: border-box; font-size: 13px; line-height: 20px; color: rgb(111, 119, 125); padding-top: 10px; padding-right: 20px; padding-bottom: 0px; padding-left: 20px; vertical-align: top;"
                                                                            valign="top">
                                                                            ${content}
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                            <table class="footer"
                                                style="box-sizing: border-box; margin-top: 50px; color: rgb(152, 156, 165); text-align: center; font-size: 11px; padding-top: 5px; padding-right: 5px; padding-bottom: 5px; padding-left: 5px;"
                                                align="center">
                                                <tbody style="box-sizing: border-box;">
                                                    <tr style="box-sizing: border-box;">
                                                        <td class="footer-cell" style="box-sizing: border-box;">
                                                            <table id="ioaik"
                                                                style="box-sizing: border-box; margin: 0 auto 10px auto; padding: 5px 5px 5px 5px; width: 100%;"
                                                                width="100%">
                                                                <tbody style="box-sizing: border-box;">
                                                                    <tr style="box-sizing: border-box;">
                                                                        <td id="ilzoq"
                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 0; width: 50%;"
                                                                            width="50%" valign="top">
                                                                            <table id="isv5n"
                                                                                style="box-sizing: border-box; margin: 0; padding:0px; width: 100%;"
                                                                                width="100%">
                                                                                <tbody style="box-sizing: border-box;">
                                                                                    <tr style="box-sizing: border-box;">
                                                                                        <td id="irtyo"
                                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 0;"
                                                                                            valign="top">
                                                                                            <img id="ia14g"
                                                                                                src="${baseURL}/logo192.png"
                                                                                                style="box-sizing: border-box; color: black; width: 48px; height: 48px;"
                                                                                                width="45" height="48">
                                                                                        </td>
                                                                                        <td id="ino5f"
                                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 0;"
                                                                                            valign="top">
                                                                                            <div class="c1144"
                                                                                                style="box-sizing: border-box; padding-top: 10px; padding-right: 10px; padding-bottom: 10px; padding-left: 5px;text-align:left; font-size: 17px; font-weight: 700; color: #c64756;">
                                                                                                <span
                                                                                                    style="box-sizing: border-box; font-size: 24px;"><strong
                                                                                                        style="box-sizing: border-box;">BuildUrCv<br
                                                                                                            style="box-sizing: border-box;"></strong></span>
                                                                                            </div>
                                                                                        </td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </td>
                                                                        <td id="i3f42"
                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 5px 0 0 0; width: 50%;"
                                                                            width="50%" valign="top">
                                                                            <table id="il19f"
                                                                                style="box-sizing: border-box; margin: 0; padding: 5px 5px 5px 5px; width: 100%;"
                                                                                width="100%">
                                                                                <tbody style="box-sizing: border-box;">
                                                                                    <tr style="box-sizing: border-box;">
                                                                                        <td id="ixeqc"
                                                                                            style="box-sizing: border-box; font-size: 12px; font-weight: 300; vertical-align: top; color: rgb(111, 119, 125); margin: 0; padding: 0; text-align: right; width: auto;"
                                                                                            valign="top" align="right">
                                                                                            <img id="icjy3"
                                                                                                src="${baseURL}/icon-facebook.png"
                                                                                                class="icon-img"
                                                                                                style="box-sizing: border-box; width: 34px; height: 35px; color: black;margin-left: 10px;"
                                                                                                width="34" height="35">
                                                                                            <img id="ijpjx"
                                                                                                src="${baseURL}/icon-instagram.png"
                                                                                                class="icon-img"
                                                                                                style="box-sizing: border-box; width: 34px; height: 35px; color: black;margin-left: 10px;"
                                                                                                width="34" height="35">
                                                                                            <img id="i3lch"
                                                                                                src="${baseURL}/icon-whatsapp.png"
                                                                                                class="icon-img"
                                                                                                style="box-sizing: border-box; width: 34px; height: 35px; color: black;margin-left: 10px;"
                                                                                                width="34" height="35">
                                                                                        </td>
                                                                                    </tr>
                                                                                </tbody>
                                                                            </table>
                                                                        </td>
                                                                    </tr>
                                                                </tbody>
                                                            </table>
                                                            <div class="c2577"
                                                                style="box-sizing: border-box; padding-top: 10px; padding-right: 10px; padding-bottom: 10px; padding-left: 10px;">
                                                                <p class="footer-info"
                                                                    style="box-sizing: border-box; padding: 5px 20px 5px 20px; line-height: 1.4">
                                                                    You
                                                                    have recieved this email as you as you have registered this
                                                                    email&nbsp; for starting&nbsp; your Cv/Resume using our
                                                                    BuildUrCv wizard. If you don't wish to recieve further
                                                                    e-mails on this account, please contact us
                                                                    <br style="box-sizing: border-box;">
                                                                </p>

                                                                <div id="ihgaf" style="box-sizing: border-box; padding: 0px;">
                                                                    <h3 class="mb-5 main-heading--moto"
                                                                        style="box-sizing: border-box;">Preparing you towards
                                                                        your “Dream Job”
                                                                        <br style="box-sizing: border-box;">
                                                                    </h3>
                                                                </div>
                                                                <p style="box-sizing: border-box;">
                                                                    <a href="https://buildurcv.com" title="Build ur cv"
                                                                        class="link"
                                                                        style="box-sizing: border-box; color: #c64756;">BuildUrCv.com</a>
                                                                    <br style="box-sizing: border-box;">
                                                                </p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                </tbody>
            </table>
        </body>
        </html>
        
    `;
}
