$baseUrl = "http://localhost:5000/api"
$email = "test_api_$(Get-Random)@test.com"
$headers = @{ "Content-Type" = "application/json" }

Write-Host "1. Signing up user: $email"
$signupBody = @{
    username = "testuser"
    email = $email
    password = "password123"
} | ConvertTo-Json

try {
    $signupRes = Invoke-RestMethod -Uri "$baseUrl/auth/signup" -Method Post -Headers $headers -Body $signupBody
    $token = $signupRes.token
    $userId = $signupRes.user.id
    Write-Host "   Success! Token: $($token.Substring(0, 10))..."
    Write-Host "   UserId: $userId"
} catch {
    Write-Error "Signup failed: $_"
    exit 1
}

Write-Host "`n2. Making Prediction with UserId"
$predictBody = @{
    newsText = "This is a verification history test."
    userId = $userId
} | ConvertTo-Json

try {
    $predictRes = Invoke-RestMethod -Uri "$baseUrl/news/predict" -Method Post -Headers $headers -Body $predictBody
    Write-Host "   Prediction: $($predictRes.prediction)"
} catch {
    Write-Error "Prediction failed: $_"
    exit 1
}

Write-Host "`n3. Fetching History"
$authHeaders = @{ 
    "Content-Type" = "application/json"
    "x-auth-token" = $token
}

try {
    $historyRes = Invoke-RestMethod -Uri "$baseUrl/news/history" -Method Get -Headers $authHeaders
    if ($historyRes.Count -gt 0) {
        Write-Host "   Success! Found validation entry:"
        Write-Host "   - Text: $($historyRes[0].newsText)"
        Write-Host "   - Prediction: $($historyRes[0].prediction)"
    } else {
        Write-Error "   Failed! History is empty."
    }
} catch {
    Write-Error "History fetch failed: $_"
    exit 1
}
