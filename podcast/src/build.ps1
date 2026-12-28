# Builds the podcast MP3 files from gh200.txt with the Windows voices and ffmpeg.
# Usage: powershell -File podcast/src/build.ps1 [-Only 1]
param([int]$Only = 0)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$out = Split-Path $PSScriptRoot
$ep = $null; $eps = @()
foreach ($l in Get-Content "$PSScriptRoot\gh200.txt" -Encoding UTF8) {
  if ($l -match '^# (\d+)\|([a-z-]+)\|(.+)$') { $ep = @{n=[int]$Matches[1]; slug=$Matches[2]; title=$Matches[3]; items=@()}; $eps += $ep }
  elseif ($l.Trim()) { $ep.items += ,($l -split '\|') }
}
foreach ($e in $eps) {
  if ($Only -and $e.n -ne $Only) { continue }
  $wav = Join-Path $env:TEMP "gh200-$($e.n).wav"; $mp3 = "$out\gh200-$($e.n)-$($e.slug).mp3"
  $fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(22050, 'Sixteen', 'Mono')
  $s = New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.SetOutputToWaveFile($wav, $fmt)
  function Say($voice, $text, $rate, $ms) {
    $p = New-Object System.Speech.Synthesis.PromptBuilder([Globalization.CultureInfo]'en-US')
    $p.StartVoice($voice); $p.AppendText($text); $p.EndVoice(); $p.AppendBreak([TimeSpan]::FromMilliseconds($ms))
    $s.Rate = $rate; $s.Speak($p)
  }
  $q = 'Microsoft Zira Desktop'; $a = 'Microsoft David Desktop'
  Say $q "GH two hundred. $($e.title). Listen to each question, answer in the pause, then hear the answer." 0 1500
  for ($i = 0; $i -lt $e.items.Count; $i++) {
    Say $q "Question $($i + 1). $($e.items[$i][0])" 0 6000
    Say $a $e.items[$i][1] -1 1800
  }
  Say $q 'End of this episode.' 0 500
  $s.Dispose()
  & ffmpeg -y -loglevel error -i $wav -af 'loudnorm=I=-16:TP=-1.5:LRA=11' -ar 44100 -ac 1 -b:a 64k -metadata "title=$($e.title)" -metadata 'artist=Study pocket' -metadata 'album=GH-200 pocket review' -metadata "track=$($e.n)" $mp3
  if ($LASTEXITCODE) { throw "ffmpeg failed on $mp3" }
  Remove-Item $wav
  '{0}  {1:n1} MB' -f (Split-Path $mp3 -Leaf), ((Get-Item $mp3).Length / 1MB)
}
