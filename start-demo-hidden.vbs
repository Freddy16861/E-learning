Option Explicit

Dim shell, fileSystem, folderPath, scriptPath, command, exitCode
Set shell = CreateObject("WScript.Shell")
Set fileSystem = CreateObject("Scripting.FileSystemObject")

folderPath = fileSystem.GetParentFolderName(WScript.ScriptFullName)
scriptPath = fileSystem.BuildPath(folderPath, "start-demo.ps1")
command = "powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File " & Chr(34) & scriptPath & Chr(34)

' Window style 0 keeps PowerShell completely hidden. Waiting here lets the
' PowerShell launcher monitor the browser and stop the service when it closes.
exitCode = shell.Run(command, 0, True)

If exitCode <> 0 And exitCode <> 2 Then
    MsgBox "Demo failed to start. Please close other demo windows and try again.", vbCritical, "English Book Demo"
End If
