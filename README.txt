IoT Weather Monitoring Web Application - Part 3

LOCAL SETUP
1. Install Node.js (LTS).
2. Open a terminal in this project folder.
3. Run: npm install
4. Create a file named .env in this folder.
5. Put your MongoDB Atlas connection string in .env:
   MONGODB_URI=mongodb+srv://...
   PORT=3000
6. In MongoDB Atlas, allow network access for your deployment host.
   For local testing, allow your current IP address.
7. Run: npm start
8. Open: http://localhost:3000

DEPLOYMENT ON RENDER
1. Create a MongoDB Atlas database and a database user.
2. Push this project to your own GitHub repository. Do not commit .env.
3. In Render, create a new Web Service and connect that repository.
4. Build Command: npm install
5. Start Command: npm start
6. Add environment variable MONGODB_URI with your Atlas connection string.
7. Deploy the service.
8. Choose a Render service name that includes your family name, if available.
9. Open the public Render URL and test Fetch Now.

The app uses the coordinates in the course example (36.75, 3.06), near Algiers.
The automatic collection runs once at startup and then every hour.
