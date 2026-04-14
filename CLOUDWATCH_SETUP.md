# Setting up AWS CloudWatch on EC2

This guide will walk you through setting up AWS CloudWatch on your deployed EC2 instance. We will use the **Unified CloudWatch Agent**, which is the recommended approach. It allows you to:
1. Track system metrics (Memory, Disk usage) that basic EC2 monitoring doesn't cover.
2. Send application logs (like Nginx logs and PM2 logs) directly to CloudWatch without any code changes.

## Step 1: Give your EC2 Instance the Correct IAM Role

Your EC2 instance needs permission to send logs and metrics to CloudWatch.
1. Go to the **IAM Dashboard** in your AWS Console.
2. Click **Roles** -> **Create role**.
3. Choose **AWS service** -> **EC2** -> Next.
4. Search for and attach the policy named `CloudWatchAgentServerPolicy`.
5. Name the role (e.g., `EC2-CloudWatch-Role`) and create it.
6. Go back to your **EC2 Dashboard**, select your instance (`13.233.73.222`), click **Actions** -> **Security** -> **Modify IAM role**.
7. Attach the role you just created and save.

---

## Step 2: Install the CloudWatch Agent

SSH into your EC2 instance and download the CloudWatch agent:

```bash
# Download the agent
wget https://amazoncloudwatch-agent.s3.amazonaws.com/ubuntu/amd64/latest/amazon-cloudwatch-agent.deb

# Install it
sudo dpkg -i -E ./amazon-cloudwatch-agent.deb
```

---

## Step 3: Configure the CloudWatch Agent

We need to tell the agent what to monitor. Create a configuration file:

```bash
sudo nano /opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json
```

Paste the following JSON configuration. This configuration monitors basic system metrics and tracks Nginx access/error logs along with your Node.js PM2 logs.

> [!NOTE]
> Make sure the PM2 log paths (e.g., `/home/ubuntu/.pm2/logs/gram-app-out.log`) match the name you used when starting PM2. You can check your PM2 logs path by running `pm2 logs`.

```json
{
  "agent": {
    "metrics_collection_interval": 60,
    "run_as_user": "root"
  },
  "metrics": {
    "metrics_collected": {
      "mem": {
        "measurement": ["mem_used_percent"],
        "metrics_collection_interval": 60
      },
      "disk": {
        "measurement": ["used_percent"],
        "metrics_collection_interval": 60,
        "resources": ["/"]
      }
    }
  },
  "logs": {
    "logs_collected": {
      "files": {
        "collect_list": [
          {
            "file_path": "/var/log/nginx/access.log",
            "log_group_name": "Grampanchayat-Nginx-Access",
            "log_stream_name": "{instance_id}"
          },
          {
            "file_path": "/var/log/nginx/error.log",
            "log_group_name": "Grampanchayat-Nginx-Error",
            "log_stream_name": "{instance_id}"
          },
          {
            "file_path": "/home/ubuntu/.pm2/logs/gram-app-out.log",
            "log_group_name": "Grampanchayat-App-Logs",
            "log_stream_name": "{instance_id}"
          },
          {
            "file_path": "/home/ubuntu/.pm2/logs/gram-app-error.log",
            "log_group_name": "Grampanchayat-App-Errors",
            "log_stream_name": "{instance_id}"
          }
        ]
      }
    }
  }
}
```

Save and exit (`Ctrl+O`, `Enter`, `Ctrl+X`).

---

## Step 4: Start the CloudWatch Agent

Apply the configuration and start the agent:

```bash
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl \
    -a fetch-config -m ec2 -s -c \
    file:/opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json
```

Check the status to make sure it's running:
```bash
sudo systemctl status amazon-cloudwatch-agent
```

---

## Step 5: View Your Data in AWS Console

1. **Wait a few minutes** for the data to populate.
2. Open the **CloudWatch Dashboard** in AWS.
3. Under **Logs** -> **Log groups**, you will now see:
   - `Grampanchayat-App-Logs`
   - `Grampanchayat-App-Errors`
   - `Grampanchayat-Nginx-Access`
   - `Grampanchayat-Nginx-Error`
4. Under **Metrics** -> **All metrics** -> **CWAgent**, you will find Custom metrics for things like your server's RAM usage (`mem_used_percent`).

> [!TIP]
> PM2 automatically outputs your `console.log()` statements to log files (typically in `~/.pm2/logs/`). With this setup, all those logs automatically appear in CloudWatch—no changes to your Node.js code are required!
