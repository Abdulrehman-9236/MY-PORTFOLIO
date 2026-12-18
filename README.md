# Abdul Rehman | Personal Portfolio Website
live 🔗: https://abdulrehman-9236.github.io/MY-PORTFOLIO/

A responsive, animated personal portfolio website for **Abdul Rehman** (Full-Stack Developer & Operations Trainee, Karachi, Pakistan). It is built with plain HTML, CSS and JavaScript (no frameworks, no build step), packaged as a Docker image served by Nginx, and published publicly with GitHub Pages.

## Features
- Sections: Home, About, Experience, Skills, Projects, Education, Certifications and Contact
- Responsive layout for desktop and mobile screens (collapsible menu on small screens)
- Light and dark theme toggle
- Project cards that open a details window (features, tools, GitHub link)
- Certificates (PDF with thumbnails) and downloadable resume (PDF and Word)
- Scroll progress bar, scroll-reveal animations and a back-to-top button

## Projects shown on the website
1. Secure Healthcare Network System (Cisco Packet Tracer, networking)
2. Campus Lost & Found (full-stack web app)
3. AI-Based Emotion Recognition (machine learning)
4. DNA Sequence Similarity Analyzer (algorithms and bioinformatics)
5. Digital Clock System (digital logic design)

## Technologies Used
| Area | Tools |
|---|---|
| Frontend | HTML5, CSS3, JavaScript (vanilla) |
| Containerization | Docker, Nginx (nginx:alpine image) |
| Version control | Git, GitHub |
| Hosting | GitHub Pages |
| Environment | Ubuntu Linux |

## Project Structure
```
.
├── index.html        # Page structure and content
├── style.css         # Styling, themes and responsive layout
├── script.js         # Interactions, animations and project details
├── assets/           # Photo, resume and certificate files
├── Dockerfile        # Nginx-based image for the website
├── .dockerignore     # Files excluded from the Docker build
└── README.md
```

## Run Locally (without Docker)
Open `index.html` in any web browser.

## Run with Docker
Requirements: Docker installed on Ubuntu.

```bash
# 1. Build the image
sudo docker build -t abdul-portfolio .

# 2. Run the container (host port 8080 -> container port 80)
sudo docker run -d --name portfolio -p 8080:80 abdul-portfolio

# 3. Check the image and the running container
sudo docker images
sudo docker ps
```

Then open **http://localhost:8080** in a browser (use `http://`, not `https://`).

Stop and remove the container:

```bash
sudo docker stop portfolio && sudo docker rm portfolio
```

## Publish with GitHub Pages
1. Push the code to a GitHub repository using Git from the terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Abdulrehman-9236/<repository-name>.git
   git push -u origin main
   ```
2. In the repository open **Settings → Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, select branch **main** and folder **/ (root)**, then click **Save**.
4. After a minute the site is live at `https://abdulrehman-9236.github.io/<repository-name>/`.

## Contact
- Email: a.rehman.r.work@gmail.com
- LinkedIn: https://www.linkedin.com/in/abdul-rehman-074b22404/
- GitHub: https://github.com/Abdulrehman-9236
