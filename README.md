# Serverless Contact Form
A web-based contact form that sends emails directly using AWS Lambda and SES.

This project allows users to submit their name, email, and message on a website,
which is sent directly to a specified email inbox without needing a backend server.

Setup / Installation Instructions:

1. Clone the repository.
2. Deploy `lambda.js` to AWS Lambda.
3. Set up API Gateway endpoint.
4. Update API URL in `contactform.html`.
5. Open HTML file in browser and test.

Architecture of the Project:

User Browser
    |
    | (Submit Form)
    v
Frontend (HTML/CSS/JS)
    |
    | (POST request)
    v
API Gateway (AWS)
    |
    | (Triggers)
    v
AWS Lambda (Node.js)
    |
    | (Send Email via SES)
    v
Amazon SES
    |
    | (Email Delivery)
    v
Receiver Email Inbox

link to report[Serverless Contact Form Project Report.pdf](https://github.com/user-attachments/files/21790717/Serverless.Contact.Form.Project.Report.pdf)

