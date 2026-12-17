$ErrorActionPreference = "Stop"

function Assert-Command($Name) {
    if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
        throw "$Name was not found. Install Node.js 22 LTS (which includes npm), reopen PowerShell, and run this script again."
    }
}

Assert-Command "node"
Assert-Command "npm"

$nodeMajor = [int]((node -p "process.versions.node.split('.')[0]"))
if ($nodeMajor -lt 20) {
    throw "Node.js 20 or newer is required. Node.js 22 LTS is recommended."
}

Push-Location $PSScriptRoot
try {
    Write-Host "Installing desktop build dependencies..."
    npm install
    if ($LASTEXITCODE -ne 0) { throw "npm install failed." }

    Write-Host "Building the Windows x64 portable application..."
    npm run build:win
    if ($LASTEXITCODE -ne 0) { throw "The Windows build failed." }

    $output = Join-Path (Split-Path $PSScriptRoot -Parent) "dist"
    Write-Host ""
    Write-Host "Build complete. Output folder:"
    Write-Host $output
    Get-ChildItem -Path $output -Filter "*.exe" -ErrorAction SilentlyContinue |
        Select-Object FullName, Length
}
finally {
    Pop-Location
}