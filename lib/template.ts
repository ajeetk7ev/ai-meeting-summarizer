const EmailTemplate = (summary: string, sender: string) => {
  return `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <title>Meeting Summary</title>
  <style>
    body {
      background-color: #f9f9f9;
      font-family: Arial, sans-serif;
      font-size: 16px;
      line-height: 1.5;
      color: #333333;
      margin: 0;
      padding: 0;
    }

    .container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      border: 1px solid #e0e0e0;
    }

    .header {
      background-color: #4f46e5;
      padding: 16px;
      text-align: center;
    }

    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 20px;
    }

    .body {
      padding: 24px;
    }

    .body p {
      margin-bottom: 16px;
      font-size: 14px;
    }

    .summary-box {
      background-color: #f3f4f6;
      padding: 16px;
      border-radius: 6px;
      font-size: 14px;
      color: #1f2937;
      white-space: pre-wrap;
    }

    .footer {
      padding: 16px;
      text-align: center;
      font-size: 12px;
      color: #9ca3af;
      border-top: 1px solid #e5e7eb;
    }
  </style>
</head>

<body>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>Meeting Summary</h1>
    </div>

    <!-- Body -->
    <div class="body">
      <p><strong>From:</strong> ${sender}</p>
      <p><strong>Summary:</strong></p>
      <div class="summary-box">
        ${summary}
      </div>
    </div>

    <!-- Footer -->
    <div class="footer">
      Sent via <strong>AI MEETING SUMMARIZER</strong>
    </div>
  </div>
</body>

</html>`;
};

export default EmailTemplate;
