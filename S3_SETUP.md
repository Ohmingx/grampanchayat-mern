# Setting up AWS S3 for Image Uploads

This guide covers everything required on the AWS side so that your newly updated backend code correctly streams all citizen documents, applications, and gallery images to your AWS S3 Bucket instead of the local hard drive.

---

## Step 1: Create the S3 Bucket

First, we need to create the storage bucket where all the pictures and files will be kept.

1. Go to the **S3 Dashboard** in your AWS Console.
2. Click **Create bucket**.
3. **Bucket name:** Enter a unique name (e.g., `grampanchayat-app-images`).
4. **AWS Region:** Choose an appropriate region (e.g., `ap-south-1` for Mumbai).
5. **Object Ownership:** Leave as *ACLs disabled (recommended)*.
6. **Block Public Access settings:**
   - Since these are typically public images (like gallery photos and awards), **uncheck** the box that says "Block *all* public access".
   - Acknowledge the warning that objects can become public.
7. Scroll down and click **Create bucket**.

---

## Step 2: Set the Bucket Policy (Public Read)

Once the bucket is created, we must explicitly allow anyone on the internet to view the images (so your React frontend can display them).

1. Click on your newly created bucket name.
2. Go to the **Permissions** tab.
3. Scroll down to **Bucket policy** and click **Edit**.
4. Paste the following JSON policy. **Important:** Replace `grampanchayat-app-images` with the actual name of your bucket!

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::grampanchayat-app-images/*"
        }
    ]
}
```
5. Click **Save changes**.

---

## Step 3: Grant EC2 Permissions to S3 (IAM Role)

Since you are running this app legitimately on an EC2 instance, you do **not** need to create vulnerable, long-lived Access Keys (as I mistakenly initially stated). AWS allows EC2 instances to communicate seamlessly with S3 if you attach the correct IAM Role to the machine. This is significantly more secure!

If you already created a role for CloudWatch (`EC2-CloudWatch-Role`), we can just add S3 access to it:

1. Go to the **IAM Dashboard** in your AWS Console.
2. Click **Roles** and find your EC2 role (e.g., `EC2-CloudWatch-Role`).
3. Click on the role, then click **Add permissions** -> **Attach policies**.
4. In the search box, look for `AmazonS3FullAccess`, check the box next to it, and click **Add permissions**.

If you *don't* have an IAM role attached to your EC2 instance yet:
1. Click **Roles** -> **Create role**.
2. Select **AWS service** -> **EC2** and click Next.
3. Search for and attach `AmazonS3FullAccess`.
4. Name the role (e.g., `EC2-Web-Role`) and create it.
5. Go back to your **EC2 Dashboard**, select your instance (`13.233.73.222`), click **Actions** -> **Security** -> **Modify IAM role**. Attach the role you just created.

---

## Step 4: Environment Variables

Because your EC2 instance natively has the S3 permissions through its attached role, your Node.js backend SDK automatically generates temporary security credentials behind the scenes. 

You no longer need `AWS_ACCESS_KEY_ID` or `AWS_SECRET_ACCESS_KEY`! 

SSH into your remote EC2 server:

```bash
cd /home/ubuntu/grampanchayat-mern/grampanchayat-mern/server
nano .env
```

Add these two variables to let the AWS SDK know which region and bucket to default to:

```env
AWS_REGION=ap-south-1
AWS_S3_BUCKET_NAME=grampanchayat-app-images
```
*(Your access keys are intentionally omitted for safety)*

Save the file (`Ctrl+O`, `Enter`, `Ctrl+X`).

---

## Step 5: Install Dependencies and Restart PM2

Earlier, we updated your codebase to support `multer-s3`. To fetch the new npm packages and restart the server, run:

```bash
# In the server folder on your EC2 instance
npm install
pm2 restart gram-app
```

> [!SUCCESS]
> **Setup Complete!**
> Go to your live website and try uploading a new document or member photo. It should securely bounce directly to your AWS S3 bucket, and your MongoDB database will now store the `https://bucket-name.s3.region.amazonaws.com/...` URL!
