# Jenkins Setup for Adaptive Fitness (Frontend)

This guide shows how to create a Jenkins job that builds the frontend Docker image using the included `Jenkinsfile`.

Prerequisites:
- Jenkins installed and running
- Docker available on the Jenkins agent or use a Docker-enabled Jenkins node
- Credentials added to Jenkins (optional) for pushing images to a registry

Steps:

1. Create a new Pipeline job in Jenkins
   - Job type: Pipeline
   - Pipeline definition: "Pipeline script from SCM"
   - SCM: Git
   - Repository: your repository URL (HTTPS or SSH)
   - Branch: `main` (or your branch)

2. Configure credentials (optional)
   - If you plan to push images, add credentials in Jenkins (Manage Jenkins → Credentials)
   - Use type "Username with password"
   - Set the ID to `registry-creds` (or update the `Jenkinsfile` to match)

3. Set up the Jenkins agent
   - Ensure the agent has Docker installed and the Jenkins user can run Docker commands.
   - If using Jenkins inside Docker, ensure Docker socket is available or use Docker-in-Docker plugin.

4. Run the job
   - The `Jenkinsfile` will check out the repository, build the frontend Docker image from `frontend/`, and (optionally) push the image to the configured registry.

Troubleshooting
- If you encounter Docker storage I/O errors, restart Docker on the agent and check disk health.
- For permission errors, confirm the Jenkins user has rights to run Docker or configure a Docker group.

Notes
- Replace `your-registry.example.com` in the `Jenkinsfile` with your actual registry when you add push steps.
- The job uses `docker.build()` which requires the Pipeline `docker` plugin.
