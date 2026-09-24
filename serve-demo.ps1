param(
    [Parameter(Mandatory = $true)]
    [string]$Root,

    [int]$Port = 3000
)

$ErrorActionPreference = 'Stop'
$rootPath = [IO.Path]::GetFullPath($Root).TrimEnd('\')
$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.png'  = 'image/png'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.webp' = 'image/webp'
    '.mp3'  = 'audio/mpeg'
    '.wav'  = 'audio/wav'
}

function Write-ResponseHeader {
    param(
        [IO.Stream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [string]$ContentType,
        [long]$ContentLength,
        [string[]]$ExtraHeaders = @()
    )

    $lines = @(
        "HTTP/1.1 $StatusCode $StatusText",
        "Content-Type: $ContentType",
        "Content-Length: $ContentLength",
        'Accept-Ranges: bytes',
        'Connection: close'
    ) + $ExtraHeaders + @('', '')
    $bytes = [Text.Encoding]::ASCII.GetBytes(($lines -join "`r`n"))
    $Stream.Write($bytes, 0, $bytes.Length)
}

$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
$listener.Start()

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $stream = $client.GetStream()
            $reader = [IO.StreamReader]::new($stream, [Text.Encoding]::ASCII, $false, 4096, $true)
            $requestLine = $reader.ReadLine()
            if (-not $requestLine) { continue }

            $requestParts = $requestLine.Split(' ')
            if ($requestParts.Count -lt 2) { continue }
            $method = $requestParts[0]
            $rawTarget = $requestParts[1].Split('?')[0]
            $headers = @{}
            while (($line = $reader.ReadLine()) -ne $null -and $line -ne '') {
                $separator = $line.IndexOf(':')
                if ($separator -gt 0) {
                    $headers[$line.Substring(0, $separator).Trim().ToLowerInvariant()] = $line.Substring($separator + 1).Trim()
                }
            }

            if ($rawTarget -eq '/') { $rawTarget = '/index.html' }
            $relativePath = [Uri]::UnescapeDataString($rawTarget).TrimStart('/').Replace('/', '\')
            $filePath = [IO.Path]::GetFullPath((Join-Path $rootPath $relativePath))

            if (-not $filePath.StartsWith($rootPath + '\', [StringComparison]::OrdinalIgnoreCase) -or -not [IO.File]::Exists($filePath)) {
                $body = [Text.Encoding]::UTF8.GetBytes('404 Not Found')
                Write-ResponseHeader $stream 404 'Not Found' 'text/plain; charset=utf-8' $body.Length
                if ($method -ne 'HEAD') { $stream.Write($body, 0, $body.Length) }
                continue
            }

            $fileInfo = [IO.FileInfo]::new($filePath)
            $start = [long]0
            $end = $fileInfo.Length - 1
            $statusCode = 200
            $statusText = 'OK'
            $extraHeaders = @()

            if ($headers.ContainsKey('range') -and $headers['range'] -match '^bytes=(\d*)-(\d*)$') {
                if ($matches[1]) { $start = [long]$matches[1] }
                if ($matches[2]) { $end = [Math]::Min([long]$matches[2], $end) }
                if ($start -le $end -and $start -lt $fileInfo.Length) {
                    $statusCode = 206
                    $statusText = 'Partial Content'
                    $extraHeaders += "Content-Range: bytes $start-$end/$($fileInfo.Length)"
                }
            }

            $contentLength = $end - $start + 1
            $extension = $fileInfo.Extension.ToLowerInvariant()
            $contentType = if ($mimeTypes.ContainsKey($extension)) { $mimeTypes[$extension] } else { 'application/octet-stream' }
            Write-ResponseHeader $stream $statusCode $statusText $contentType $contentLength $extraHeaders

            if ($method -ne 'HEAD') {
                $fileStream = [IO.File]::OpenRead($filePath)
                try {
                    $fileStream.Position = $start
                    $remaining = $contentLength
                    $buffer = [byte[]]::new(65536)
                    while ($remaining -gt 0) {
                        $read = $fileStream.Read($buffer, 0, [Math]::Min($buffer.Length, $remaining))
                        if ($read -le 0) { break }
                        $stream.Write($buffer, 0, $read)
                        $remaining -= $read
                    }
                }
                finally {
                    $fileStream.Dispose()
                }
            }
        }
        catch {
            # Browsers may cancel speculative requests; keep serving the demo.
        }
        finally {
            $client.Dispose()
        }
    }
}
finally {
    $listener.Stop()
}
