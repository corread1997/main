# Deploy Website via SSH

Use this when you have a server that accepts SSH (with the key you were given).

---

## 1. Add the public key to your server (one-time)

If **you** own the server and want to allow access with that key:

1. SSH into the server (with your current admin method):
   ```bash
   ssh your_user@YOUR_SERVER_IP
   ```
2. Append the public key to authorized keys:
   ```bash
   mkdir -p ~/.ssh
   echo 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAACAQDJx/ExmOjc2lEYyFNLWIUtNLde1TcjaTM5oVXWhw8W9yCvoocOAfkajXDf99+wnsGvotjSTSF6ZDB9BamCpeSKyXSjYB2EpZGH6GvqaPnCA9Z/oeRmltJOS5dJyvRjj0vJDgsTk6se4yUjNECQqP2inXXbwvcY7QkkRstftv1MK0fpehDmaeoyz9jvW4CjGVYaK6WrKK2oxSpnkMgoLOvQOLRG3pbqPu0LKWATKS8c716Z7nQMjGvuWXUi8dErSbszilew9TtVzIEvVzWMM6SmhChgefZfpiz3pj3kHI8zPr6kze9x1Mv+Ba9FHMSHsehbBxi8UJGPbLCBfls8vF0f7YSBHF7WQaY3ET8xIlQWm7vbOb3CEZncbZ7CJhVgokaQIC52nkPLLjSZxRQkPnPRhbE7Dznzxs4W0KmlISQjsCRlOTbZCPqFerXoPt+byagKSa7moZ99+9xPs7UZYgaLdCnJt53W2gpvIyShwksLLglS5KiEbySfQYMAXGVK71MErm1pvuoaPWaceFK15EzGZP/het5Df4hMlZZRsg6cb48T72tQaJhPIuuApvEJ0C3pLFZZ7PljLW9D/SglH9XZMmDdT3HJkL9kD5A9mqN3TtSwE2otLI6B63BukiqS5C7ZnMSVIk97k5QV6SpP/tMy22WoYQli86oPtrgsbA4ZOw==' >> ~/.ssh/authorized_keys
   chmod 600 ~/.ssh/authorized_keys
   ```
3. The person who has the **private** key for this public key can now SSH into the server.

---

## 2. Deploy the main website (static files) to the server

**You need:**

- Server host: `YOUR_SERVER_IP` or hostname (e.g. `example.com`)
- SSH user: `YOUR_USER`
- Path to your **private** key file (the one that matches the public key above), e.g. `C:\Users\deric\.ssh\id_rsa` or a key you saved as `deploy_key`
- Remote path where the site should go (e.g. `/var/www/html` or `/home/user/public_html`)

**Option A – PowerShell (Windows)**

Save your private key (the one that goes with the public key) somewhere safe, e.g. `C:\Users\deric\.ssh\deploy_key`. Then from your project folder:

```powershell
cd "c:\Users\deric\OneDrive\Documents\My first website"

# Set these (no quotes around path if it has spaces, or use quotes)
$SERVER = "YOUR_USER@YOUR_SERVER_IP"
$KEY = "C:\Users\deric\.ssh\deploy_key"
$REMOTE_PATH = "/var/www/html"

# Upload main site files (no editor folder unless you want it)
scp -i $KEY index.html it-services.html privacy.html terms.html disclosure.html styles.css script.js design-tool.js logo.png $SERVER`:${REMOTE_PATH}/
```

**Option B – Use the deploy script**

1. Copy `deploy-ssh.ps1.example` to `deploy-ssh.ps1`.
2. Edit `deploy-ssh.ps1` and set `$SERVER`, `$KEY`, and `$REMOTE_PATH`.
3. Run: `powershell -ExecutionPolicy Bypass -File deploy-ssh.ps1`

---

## 3. Deploy the React editor (optional)

To put the **editor** app on the same server:

1. Build it locally:
   ```bash
   cd editor
   npm run build
   ```
2. Upload the contents of `editor/dist/` to a folder on the server (e.g. `$REMOTE_PATH/editor/`) using the same `scp` or script, with your key and server details.

---

## Security

- **Never** commit your **private** key or put it in the repo. Keep it only on your machine (e.g. in `~/.ssh/` or `C:\Users\deric\.ssh\`).
- The **public** key is the one you add to the server’s `authorized_keys`; the **private** key is what you use with `scp` / `ssh -i` to connect.
- If you ever shared the private key, generate a new key pair and replace the public key on the server.
