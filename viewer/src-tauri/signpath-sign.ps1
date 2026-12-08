# Sign one Windows artifact with SignPath (the SignPath Foundation certificate
# for open-source projects). Tauri runs this as bundle.windows.signCommand for
# every .exe and .msi it bundles, so the app exe, the nsis setup exe and the msi
# all get the signature. When the SignPath secrets are not set in CI, the script
# exits 0 and the build stays unsigned, so the release pipeline keeps working
# before the Foundation approval.
param([string]$Path)

if (-not $env:SIGNPATH_API_TOKEN -or -not $env:SIGNPATH_ORGANIZATION_ID -or -not $env:SIGNPATH_PROJECT_SLUG) {
    Write-Host "SignPath credentials not set, skipping signing of $Path"
    exit 0
}

$base = "https://app.signpath.io/Api/v1/$env:SIGNPATH_ORGANIZATION_ID"
$auth = "Authorization: Bearer $env:SIGNPATH_API_TOKEN"
$policy = if ($env:SIGNPATH_SIGNING_POLICY_SLUG) { $env:SIGNPATH_SIGNING_POLICY_SLUG } else { 'test-signing' }
$desc = "Matan Viewer $env:SIGNPATH_VERSION"

# SubmitWithArtifact returns the created signing request in the Location header
$head = New-TemporaryFile
curl.exe -s -f -D $head -H $auth -F "projectSlug=$env:SIGNPATH_PROJECT_SLUG" -F "signingPolicySlug=$policy" -F "artifact=@$Path" -F "description=$desc" "$base/SigningRequests/SubmitWithArtifact"
$id = (Get-Content $head | Select-String 'Location: .+/SigningRequests/(.+)' | ForEach-Object { $_.Matches[0].Groups[1].Value })
Remove-Item $head
if (-not $id) { Write-Error "SignPath submit failed: no Location header"; exit 1 }

# poll until the signing request reaches a final status
$status = $null
for ($i = 0; $i -lt 120; $i++) {
    $status = curl.exe -s -H $auth "$base/SigningRequests/$id/Status" | ConvertFrom-Json
    if ($status.isFinalStatus) { break }
    Start-Sleep -Seconds 5
}
if (-not $status -or $status.status -ne 'Completed') {
    Write-Error "SignPath signing failed: $($status.workflowStatus)"
    exit 1
}

# replace the artifact with the signed version
curl.exe -s -f -H $auth -o $Path "$base/SigningRequests/$id/SignedArtifact"
Write-Host "Signed by SignPath: $Path"
