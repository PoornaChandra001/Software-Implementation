# Adaptive Fitness Recommendation System

A static frontend web application that provides personalized fitness recommendations based on user input.

## Project structure

- `frontend/` - static HTML, CSS, and JavaScript frontend

## How to use

### Open directly
Open `frontend/index.html` in your browser.

### Use a local static server
If you prefer a local server, run:

```powershell
cd "C:\Users\POORNA SKHT\OneDrive\Desktop\Software Implement\frontend"
python -m http.server 3000
```

Then visit:

```text
http://localhost:3000
```

## Notes

- This project no longer requires Node.js or Docker.
- All recommendation logic runs in the browser via `frontend/app.js`.

## Integrations: GitHub, Docker, Jenkins

This section explains how to connect the project to the common environments your faculty may use.

1) GitHub
- Create a repository and push this project. Use the provided GitHub Actions workflow at `.github/workflows/ci.yml` to build the frontend Docker image on push.

2) Docker
- A production-ready static image is available using the `frontend/Dockerfile` which serves the site with `nginx`.

	Build locally:
	```bash
	cd "C:\Users\POORNA SKHT\OneDrive\Desktop\Software Implement"
	docker build -t adaptive-fitness-frontend:latest ./frontend
	docker run --rm -p 8080:80 adaptive-fitness-frontend:latest
	```

	Then open `http://localhost:8080`.

3) Jenkins
- Add the included `Jenkinsfile` to the repository root. Configure a Jenkins job pointing to this repository. Set a credential (ID `registry-creds`) when you want to push images to a registry. The Jenkinsfile builds the Docker image from the `frontend/` folder and optionally pushes it to a registry.

Notes on credentials and registry:
- Replace `your-registry.example.com` in the `Jenkinsfile` with the registry hostname you plan to use (Docker Hub, GitHub Packages, private registry).
- In Jenkins, add credentials of type `Username with password` and set the ID to `registry-creds`.

If you want, I can add a sample GitHub Pages deployment option or a Netlify configuration for one-click deploy.
