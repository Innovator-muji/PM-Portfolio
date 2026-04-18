document.addEventListener('DOMContentLoaded', () => {
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.getElementById('terminal-body');

    // Focus input when clicking anywhere in terminal body
    terminalBody.addEventListener('click', () => {
        terminalInput.focus();
    });

    const commands = {
        help: `
            <div class="info">Available commands:</div>
            <div><span class="info">help</span>      - Show this help message</div>
            <div><span class="info">about</span>     - Display a brief summary about me</div>
            <div><span class="info">skills</span>    - List my technical skills</div>
            <div><span class="info">projects</span>  - Show my latest DevOps projects</div>
            <div><span class="info">contact</span>   - Show my contact information</div>
            <div><span class="info">clear</span>     - Clear the terminal screen</div>
            <div><span class="info">sudo</span>      - ???</div>
        `,
        about: `
            <div class="info">Parvesh Mushraf - DevOps Engineer</div>
            <div>I am passionate about automating infrastructure, building CI/CD pipelines, and ensuring system reliability at scale.</div>
            <div>Experience: 2.5+ years building AWS infrastructure and managing Kubernetes clusters.</div>
        `,
        skills: `
            <div class="info">Technical Skills:</div>
            <div>- Cloud: AWS (EC2, S3, RDS, EKS, VPC)</div>
            <div>- IaC: Terraform, CloudFormation</div>
            <div>- CI/CD: Jenkins, GitHub Actions</div>
            <div>- Containers: Docker, Kubernetes</div>
            <div>- Monitoring: Prometheus, Grafana, CloudWatch</div>
            <div>- Scripting: Bash, Node.js, Python</div>
        `,
        projects: `
            <div class="info">Recent Projects:</div>
            <div>1. Automated EKS Provisioning (Terraform)</div>
            <div>2. Serverless CI/CD Pipeline (GitHub Actions, ECS)</div>
            <div>3. Observability Stack Deployment (Prometheus/Grafana via Helm)</div>
        `,
        contact: `
            <div class="info">Contact Information:</div>
            <div>Email: your-email@example.com</div>
            <div>LinkedIn: https://linkedin.com/in/your-profile</div>
            <div>GitHub: https://github.com/your-username</div>
        `,
        sudo: `
            <div class="error">bash: sudo: permission denied. This incident will be reported.</div>
        `
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = terminalInput.value.trim().toLowerCase();
            
            // Print command
            const cmdLine = document.createElement('div');
            cmdLine.className = 'output-line';
            cmdLine.innerHTML = `<span class="prompt">parvesh@devops-portfolio:~$</span> ${val}`;
            terminalOutput.appendChild(cmdLine);

            if (val === 'clear') {
                terminalOutput.innerHTML = '';
            } else if (val === '') {
                // Do nothing
            } else if (commands[val]) {
                const response = document.createElement('div');
                response.className = 'output-line';
                response.innerHTML = commands[val];
                terminalOutput.appendChild(response);
            } else {
                const error = document.createElement('div');
                error.className = 'output-line error';
                error.textContent = \`bash: \${val}: command not found\`;
                terminalOutput.appendChild(error);
            }

            terminalInput.value = '';
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }
    });
});
