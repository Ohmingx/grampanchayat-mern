# Deployment Guide for Grampanchayat MERN App

This guide provides step-by-step instructions for deploying your application on the EC2 instance `13.233.73.222` while connecting it to your MongoDB Atlas cluster.

## Architecture

We have refactored the project slightly to operate as a monolith in production:
- The backend Node.js (Express) server serves your API on port `5000`.
- The same Express server also serves the client (React + Vite) static build files from `client/dist`. 
- With this setup, you only need to run the Node.js server to run both the frontend and backend. 

## Prerequisites

1. Access to the EC2 server (`13.233.73.222`) via SSH.
2. The code needs to be pulled/cloned onto the server.

> [!CAUTION]
> Ensure you securely transfer your `.env` variables or recreate them on the EC2 server. Do not commit `.env` to public repositories.

---

## 1. Important EC2 Security Group (Port) Changes

Before accessing your app over the internet, you need to open the relevant ports in the AWS EC2 Security Group.

1. Go to your **AWS Console** -> **EC2 Dashboard**.
2. Select your instance (`13.233.73.222`).
3. Click on the **Security** tab and click on the associated Security Group.
4. Click **Edit inbound rules**.
5. Add the following rules:
   - **Type**: HTTP (port 80), **Source**: `0.0.0.0/0` (Allows web traffic)
   - **Type**: HTTPS (port 443), **Source**: `0.0.0.0/0` (Allows secure web traffic)
   - **Type**: Custom TCP (port 5000), **Source**: `0.0.0.0/0` (Allows direct access to Node.js server before Nginx setup - optional if using Nginx)
   - **Type**: SSH (port 22), **Source**: `My IP` or `0.0.0.0/0` (For your own terminal access)

---

## 2. Server Setup (SSH into EC2)

Connect to your EC2 instance via SSH:
```bash
ssh -i "your-key.pem" ubuntu@13.233.73.222
```

Update system and install necessary packages (Node.js & NPM, PM2, and Nginx):
```bash
sudo apt update
sudo apt install -y curl
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx

# Install PM2 globally to manage background Node.js processes
sudo npm install -g pm2
```

---

## 3. Upload & Build the Project

Once the code is on your server (e.g., cloned via Git in `/home/ubuntu/grampanchayat-mern`), run the following commands in the project directory:

```bash
# Assuming code is in /home/ubuntu/grampanchayat-mern/grampanchayat-mern
cd /home/ubuntu/grampanchayat-mern/grampanchayat-mern

# Install root dependencies
npm install

# Install client and server dependencies
npm run install-all

# Build the frontend (React/Vite)
cd client
npm run build
```

> [!NOTE]
> We have pre-configured `server.js` to automatically serve the `/client/dist` build folder in production mode.

---

## 4. Environment Variables

Create your `.env` file in the `server/` directory of the remote machine:

```bash
cd /home/ubuntu/grampanchayat-mern/grampanchayat-mern/server
nano .env
```

Paste your production variables into it:
```env
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://siddharth:Siddharth159@cluster0.8ekzq2q.mongodb.net/grampanchayat?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your_super_secret_key_here
```

---

## 5. Running the App with PM2

To ensure the application stays alive after you close your terminal, start the Express backend using PM2:

```bash
cd /home/ubuntu/grampanchayat-mern/grampanchayat-mern/server
pm2 start server.js --name "gram-app"

# Ensure PM2 restarts on server reboot
pm2 startup
pm2 save
```

Your app is now running locally on the EC2 machine at `http://localhost:5000`.

---

## 6. Exposing via Nginx (Reverse Proxy)

We use Nginx to map traffic on standard port 80 (HTTP) to port 5000 on your machine.

Open the Nginx default config:
```bash
sudo nano /etc/nginx/sites-available/default
```

Replace the contents with:
```nginx
server {
    listen 80;
    server_name 13.233.73.222; # Alternatively use your custom domain here

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Validate and restart Nginx:
```bash
sudo nginx -t
sudo systemctl restart nginx
```

> [!SUCCESS]
> **Deployment Complete!**
> You should now be able to visit http://13.233.73.222 in your browser and see your project live, backed by MongoDB Atlas.
