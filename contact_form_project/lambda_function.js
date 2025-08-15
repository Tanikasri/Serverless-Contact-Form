const AWS = require("aws-sdk");
const ses = new AWS.SES();

exports.handler = async (event) => {
    const body = JSON.parse(event.body);

    const params = {
        Destination: { ToAddresses: [body.email] },
        Message: {
            Body: { Text: { Data: body.message } },
            Subject: { Data: `Message from ${body.name}` }
        },
        Source: "YOUR_VERIFIED_SES_EMAIL@example.com"
    };

    try {
        await ses.sendEmail(params).promise();
        return {
            statusCode: 200,
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "*",
                "Access-Control-Allow-Methods": "OPTIONS,POST"
            },
            body: JSON.stringify({ message: "Email sent successfully" })
        };
    } catch (error) {
        return {
            statusCode: 500,
            headers: {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*"
            },
            body: JSON.stringify({ message: "Error sending email", error })
        };
    }
};
