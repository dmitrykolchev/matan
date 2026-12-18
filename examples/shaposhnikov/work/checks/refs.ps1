$files = @('examples/shaposhnikov/lecture_01.md', 'examples/shaposhnikov/lecture_02.md', 'examples/shaposhnikov/lecture_03.md', 'examples/shaposhnikov/lecture_13.md', 'examples/shaposhnikov/lecture_14.md')
$labels = New-Object System.Collections.Generic.HashSet[string]
foreach ($p in $files) {
    foreach ($line in Get-Content $p -Encoding UTF8) {
        foreach ($m in [regex]::Matches($line, '\*\*(Определение|Теорема|Лемма|Следствие|Пример|Замечание|Утверждение|Задача)(ы?)\s+(\d+\.\d+(?:\.\d+)?)\s*\(')) {
            [void]$labels.Add($m.Groups[1].Value + ' ' + $m.Groups[3].Value)
        }
    }
}
$map = @{ 'определени' = 'Определение'; 'теорем' = 'Теорема'; 'лемм' = 'Лемма'; 'следств' = 'Следствие'; 'пример' = 'Пример'; 'замечан' = 'Замечание'; 'утверждени' = 'Утверждение'; 'задач' = 'Задача' }
$refp = [regex]'(?i)(Определение|Определения|Определению|Определением|Теорема|Теоремы|Теореме|Теорему|Лемма|Леммы|Лемме|Лемму|Следствие|Следствия|Следствию|Пример|Примера|Примере|Примеры|Примеров|Замечание|Замечания|Замечании|Замечанию|Утверждение|Утверждения|Утверждению|Утверждением|Задача|Задачи|Задаче|Задачу)\s+(?:о)?\s*(\d+\.\d+(?:\.\d+)?)'
$missing = @()
foreach ($p in $files) {
    $lines = Get-Content $p -Encoding UTF8
    for ($i = 0; $i -lt $lines.Count; $i++) {
        foreach ($m in $refp.Matches($lines[$i])) {
            $t = $m.Groups[1].Value.ToLower()
            $key = $null
            foreach ($k in $map.Keys) { if ($t -like ($k + '*')) { $key = $map[$k]; break } }
            $label = $key + ' ' + $m.Groups[2].Value
            if (-not $labels.Contains($label)) {
                $missing += ($p + ":" + ($i + 1) + "  " + $m.Value + "   " + $lines[$i].Substring(0, [Math]::Min(60, $lines[$i].Length)))
            }
        }
    }
}
$missing | Sort-Object -Unique
