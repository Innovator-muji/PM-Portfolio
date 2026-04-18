# DevOps Personal Portfolio

A full-stack personal portfolio website designed for a DevOps Engineer.

## Features
- **Modern UI**: Dark mode, responsive design, and smooth animations.
- **Interactive Terminal**: A CLI-like interface to view skills and projects.
- **Backend API**: Node.js and Express backend to serve static files and handle API requests.
- **Contact Form**: Functional contact form powered by Nodemailer (SMTP).

## Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Email**: Nodemailer

---

## Setup & Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Instructions

1. **Clone the repository** (or navigate to the directory):
   \`\`\`bash
   cd PM-Portfolio
   \`\`\`

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Environment Variables**:
   Rename \`.env.example\` to \`.env\` and fill in your email credentials.
   \`\`\`env
   PORT=3000
   EMAIL_SERVICE=gmail
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   \`\`\`
   *(Note: If using Gmail, you need to generate an App Password. Do not use your actual account password.)*

4. **Start the server**:
   \`\`\`bash
   npm start
   \`\`\`
   Or for development:
   \`\`\`bash
   npm run dev
   \`\`\`

5. **View in Browser**:
   Open [http://localhost:3000](http://localhost:3000)

---

## Deployment Guidance

### 1. Backend Deployment (Render or AWS EC2)
- **Render**: Connect your GitHub repository to Render as a "Web Service". Add your \`.env\` variables in the Render dashboard. Render will automatically run \`npm install\` and \`npm start\`.
- **AWS EC2**: 
  - Provision an EC2 instance (Ubuntu).
  - Install Node.js.
  - Clone your code, run \`npm install\`.
  - Use \`pm2\` to keep the Node server running: \`pm2 start server.js\`.
  - Configure Nginx as a reverse proxy to port 3000.

### 2. Frontend-Only Deployment (AWS S3 + CloudFront)
If you decide you don't need the contact form backend later, you can host the \`public/\` folder statically:
- Create an S3 Bucket and enable Static Website Hosting.
- Upload the contents of the \`public\` folder.
- Set up a CloudFront distribution pointing to the S3 bucket for HTTPS and global edge caching.