# Connect Your Website to the Database

Your site is set up to use this MySQL database:

- **Database name:** `u351468589_Pfthlife`
- **Username:** `u351468589_Dw7igf6corplif`
- **Password:** (you have it – put it only in `api/config.php`)

## One-time setup

1. **Create the config file (do not commit it)**

   In the `api` folder, copy the example config and add your password:

   - Copy `api/config.example.php` to `api/config.php`.
   - Open `api/config.php` and replace `YOUR_PASSWORD_HERE` with your actual database password.
   - Save. The file `api/config.php` is in `.gitignore`, so it will not be committed.

2. **Test the connection**

   - Upload the whole site (including the `api` folder) to your server.
   - In a browser, open: `https://yoursite.com/api/test-connection.php`
   - You should see: `{"status":"ok","message":"Connected to database successfully."}`

3. **Use the database in your site**

   - Any PHP script in `api/` can get a connection by: `$pdo = require __DIR__ . '/db.php';`
   - You can add more scripts (e.g. `api/contact.php` to save contact form submissions to a table).

## Security

- **Never** commit `api/config.php` or put your password in Git.
- **Remove or protect** `api/test-connection.php` on production (e.g. delete it or restrict by IP).
- Consider using environment variables on the server instead of `config.php` if your host supports it.

## Deploying

When you deploy with `deploy-ssh.ps1`, also upload the `api` folder so the server has:

- `api/config.php` (create it on the server or upload it only via a secure method, never commit it)
- `api/db.php`
- `api/test-connection.php` (optional; remove after testing)
- `api/config.example.php` (optional; no password)

If you create `config.php` only on your machine, upload it with scp separately and do not add it to Git.
