param([string]$path)
$f = Get-Content $path -Encoding UTF8
$lab = @()
foreach ($line in $f) {
    foreach ($m in [regex]::Matches($line, '\*\*(Определение|Теорема|Лемма|Следствие|Пример|Замечание|Утверждение|Задача)(ы?)\s+(\d+\.\d+)\s*\(')) {
        $lab += ($m.Groups[1].Value + ' ' + $m.Groups[3].Value)
    }
}
$lab | Group-Object { $_.Split(' ')[0] } | ForEach-Object {
    $nums = $_.Group | ForEach-Object { [int]$_.Split(' ')[1].Split('.')[1] }
    $name = $_.Name
    Write-Output ("labels " + $name + ": " + ($nums -join ' ') + "  gaps: " + ((1..($nums | Measure-Object -Maximum).Maximum | Where-Object { $nums -notcontains $_ }) -join ','))
}
$odd = 0
for ($i = 0; $i -lt $f.Count; $i++) {
    $c = ([regex]::Matches($f[$i], '\$')).Count
    if ($c % 2 -ne 0) { $odd++; Write-Output ("ODD line " + ($i + 1)) }
}
Write-Output ("lines=" + $f.Count + " odd=" + $odd)
Write-Output ("brace-imbalance=" + (($f | Where-Object { ([regex]::Matches($_, '\{')).Count -ne ([regex]::Matches($_, '\}')).Count }).Count))
Write-Output ("multi-display=" + (($f | Where-Object { $_ -match '^\$\$' -and $_ -notmatch '\$\$.+\$\$' }).Count))
Write-Output ("badquote=" + (($f | Where-Object { $_.StartsWith('>') -and -not $_.StartsWith('> ') -and $_.Trim() -ne '>' }).Count))
$dups = 0
for ($i = 0; $i -lt $f.Count; $i++) {
    foreach ($x in [regex]::Matches($f[$i], '(?i)(?<![\p{L}0-9_])(\p{L}+)\s+\1(?![\p{L}0-9_])')) {
        $dups++
        Write-Output ("DUP line " + ($i + 1) + ": " + $x.Value)
    }
}
Write-Output ("dup-words=" + $dups)
$plain = ($f -join ' ') -replace '\$\$[^$]*\$\$', '' -replace '\$[^$]*\$', ''
Write-Output ("stray-latin: " + (([regex]::Matches($plain, '[A-Za-z]{3,}') | ForEach-Object { $_.Value } | Sort-Object -Unique) -join ' '))
foreach ($p in @('\iff', '\implies', '\mid', '\colon', '\land', '\lor', '\blacksquare', 'LongLong', 'Упражнение ', 'Предложение', 'Иллюстрация')) {
    $n = ($f | Select-String -SimpleMatch $p).Count
    if ($n -gt 0) { Write-Output ("FORBIDDEN " + $p + " = " + $n) }
}
