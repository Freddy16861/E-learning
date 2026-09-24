$ErrorActionPreference = 'Stop'

$demoDirectory = Split-Path -Parent $MyInvocation.MyCommand.Path
$serverProcess = $null
$browserProcess = $null
$serverScript = Join-Path $demoDirectory 'serve-demo.ps1'
$browserProfile = Join-Path $env:TEMP ("english-book-demo-browser-" + [guid]::NewGuid().ToString('N'))
$demoUrl = 'http://127.0.0.1:3000/'

function Find-Browser {
    $candidates = @(
        (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'),
        (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
        (Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe')
    )

    return $candidates | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
}

try {
    $browser = Find-Browser
    if (-not $browser) {
        throw 'Microsoft Edge or Google Chrome was not found.'
    }

    Write-Host 'Starting English Book demo...'
    $serverArguments = @(
        '-NoLogo',
        '-NoProfile',
        '-ExecutionPolicy', 'Bypass',
        '-File', "`"$serverScript`"",
        '-Root', "`"$demoDirectory`"",
        '-Port', '3000'
    )
    $serverProcess = Start-Process -FilePath 'powershell.exe' `
        -ArgumentList $serverArguments `
        -WorkingDirectory $demoDirectory `
        -WindowStyle Hidden `
        -PassThru

    $serviceReady = $false
    for ($attempt = 0; $attempt -lt 20; $attempt++) {
        Start-Sleep -Milliseconds 100
        if ($serverProcess.HasExited) { break }
        try {
            $testClient = [Net.Sockets.TcpClient]::new()
            $testClient.Connect('127.0.0.1', 3000)
            $testClient.Dispose()
            $serviceReady = $true
            break
        }
        catch {
            if ($testClient) { $testClient.Dispose() }
        }
    }
    if (-not $serviceReady) {
        throw 'The demo service could not start. Port 3000 may already be in use.'
    }

    New-Item -ItemType Directory -Path $browserProfile -Force | Out-Null
    $browserArguments = @(
        '--new-window',
        $demoUrl,
        "--user-data-dir=$browserProfile",
        '--no-first-run',
        '--disable-default-apps',
        '--disable-background-mode'
    )

    $browserProcess = Start-Process -FilePath $browser `
        -ArgumentList $browserArguments `
        -PassThru

    Write-Host 'Demo is running. Close the demo window to stop the service.'
    Wait-Process -Id $browserProcess.Id
}
catch {
    try {
        $popup = New-Object -ComObject WScript.Shell
        $popup.Popup($_.Exception.Message, 0, 'English Book Demo', 16) | Out-Null
    }
    catch {
        # The hidden launcher will show a generic error if a popup is unavailable.
    }
    exit 2
}
finally {
    if ($serverProcess -and -not $serverProcess.HasExited) {
        Stop-Process -Id $serverProcess.Id -Force -ErrorAction SilentlyContinue
        $serverProcess.WaitForExit()
    }

    if (Test-Path -LiteralPath $browserProfile) {
        Remove-Item -LiteralPath $browserProfile -Recurse -Force -ErrorAction SilentlyContinue
    }
}
