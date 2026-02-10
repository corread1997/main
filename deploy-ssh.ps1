# Deploy website to ssh-p65002u351468589@212
# Fix $SERVER host if "212" is not the full hostname (e.g. use full IP or hostname).
# Put your PRIVATE key path in $KEY_PATH and run:
#   powershell -ExecutionPolicy Bypass -File deploy-ssh.ps1

$SERVER = "ssh-p65002u351468589@85"
$KEY_PATH = "C:\Users\deric\.ssh\deploy_key"   # path to your PRIVATE key (change if needed)
$REMOTE_PATH = "public_html"                     # folder on server (often public_html for web)

$PROJECT = "c:\Users\deric\OneDrive\Documents\My first website"
$FILES = @(
    "index.html",
    "it-services.html",
    "privacy.html",
    "terms.html",
    "disclosure.html",
    "styles.css",
    "script.js",
    "design-tool.js",
    "logo.png"
)

Set-Location $PROJECT
foreach ($f in $FILES) {
    if (Test-Path $f) {
        Write-Host "Uploading $f ..."
        scp -i $KEY_PATH $f "${SERVER}:${REMOTE_PATH}/"
        if ($LASTEXITCODE -ne 0) { Write-Error "Failed: $f"; exit 1 }
    }
}
Write-Host "Deploy done."
