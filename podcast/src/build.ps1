# Builds the podcast MP3 files with Piper (local neural voices) and ffmpeg.
# Scripts: gh200-es.txt (Spanish, English terms read with pron-es.txt) and gh200-en.txt.
# Piper:  https://github.com/rhasspy/piper/releases  (piper_windows_amd64.zip)
# Voices: https://huggingface.co/rhasspy/piper-voices  (.onnx and .onnx.json, in one folder)
#         If Piper says "not a single codepoint", delete the two-character keys (such as "a\u026a") from phoneme_id_map.
# Usage:  powershell -File podcast/src/build.ps1 -Piper C:\piper\piper.exe -Voices C:\piper\voices -Lang es [-Only 1]
param([ValidateSet('es','en')][string]$Lang = 'es', [Parameter(Mandatory)][string]$Piper, [Parameter(Mandatory)][string]$Voices, [int]$Only = 0)
$ErrorActionPreference = 'Stop'
$cfg = @{
  es = @{q='es_ES-sharvard-medium'; qs=1; a='es_ES-davefx-medium'; intro='Repaso de ge hache doscientos. {0}. Escucha cada pregunta, responde en la pausa, y luego oye la respuesta.'; ask='Pregunta {0}. {1}'; end='Fin del episodio.'; album='GH-200 repaso'}
  en = @{q='en_US-hfc_female-medium'; qs=0; a='en_US-ryan-high'; intro='GH two hundred. {0}. Listen to each question, answer in the pause, then hear the answer.'; ask='Question {0}. {1}'; end='End of this episode.'; album='GH-200 pocket review'}
}[$Lang]
$question = $cfg.q; $answer = $cfg.a
$pron = @{}; $rx = $null
if ($Lang -eq 'es') {
  foreach ($l in Get-Content "$PSScriptRoot\pron-es.txt" -Encoding UTF8) { if ($l -match '^([^#=][^=]*)=(.+)$') { $pron[$Matches[1].ToLower()] = $Matches[2] } }
  $alt = ($pron.Keys | Sort-Object Length -Descending | ForEach-Object { [regex]::Escape($_) }) -join '|'
  $rx = New-Object regex "(?<!\w)(?:$alt)(?!\w)", 'IgnoreCase'
}
function Speech($t) { if ($rx) { $rx.Replace($t, [Text.RegularExpressions.MatchEvaluator]{ param($m) $pron[$m.Value.ToLower()] }) } else { $t } }
$out = Split-Path $PSScriptRoot; $utf8 = New-Object Text.UTF8Encoding $false
$ep = $null; $eps = @()
foreach ($l in Get-Content "$PSScriptRoot\gh200-$Lang.txt" -Encoding UTF8) {
  if ($l -match '^# (\d+)\|([a-z-]+)\|(.+)$') { $ep = @{n=[int]$Matches[1]; slug=$Matches[2]; title=$Matches[3]; items=@()}; $eps += $ep }
  elseif ($l.Trim()) { $ep.items += ,($l -split '\|') }
}
foreach ($e in $eps) {
  if ($Only -and $e.n -ne $Only) { continue }
  $tmp = Join-Path $env:TEMP "gh200-pod-$Lang-$($e.n)"; New-Item -ItemType Directory -Force $tmp | Out-Null
  $lines = @{$question=@(); $answer=@()}; $list = @(); $k = 0
  $parts = @(,@($question, ($cfg.intro -f $e.title), 1.5))
  for ($i = 0; $i -lt $e.items.Count; $i++) {
    $parts += ,@($question, ($cfg.ask -f ($i + 1), $e.items[$i][0]), 6)
    $parts += ,@($answer, $e.items[$i][1], 1.8)
  }
  $parts += ,@($question, $cfg.end, 1.5)
  foreach ($p in $parts) {
    $wav = ('{0:d3}.wav' -f $k++); $lines[$p[0]] += (@{text=(Speech $p[1]); output_file=$wav} | ConvertTo-Json -Compress)
    $list += "file '$wav'"; $list += "file 'gap$($p[2]).wav'"
  }
  foreach ($g in 1.5, 1.8, 6) { & ffmpeg -y -loglevel error -f lavfi -i 'anullsrc=r=22050:cl=mono' -t $g -c:a pcm_s16le "$tmp\gap$g.wav" }
  foreach ($v in $question, $answer) {
    [IO.File]::WriteAllText("$tmp\$v.jsonl", (($lines[$v] -join "`n") + "`n"), $utf8)
    $pr = Start-Process $Piper -WorkingDirectory $tmp -NoNewWindow -Wait -PassThru -RedirectStandardInput "$tmp\$v.jsonl" -RedirectStandardError "$tmp\$v.log" -RedirectStandardOutput "$tmp\$v.out" `
      -ArgumentList '-m', "`"$Voices\$v.onnx`"", '--json-input', '--length_scale', '1.12', '-s', $(if ($v -eq $question) { $cfg.qs } else { 0 }), '--sentence_silence', '0.35'
    if ($pr.ExitCode) { throw "piper failed, see $tmp\$v.log" }
  }
  [IO.File]::WriteAllText("$tmp\list.txt", ($list -join "`n"), $utf8)
  $mp3 = "$out\gh200-$Lang-$($e.n)-$($e.slug).mp3"
  & ffmpeg -y -loglevel error -f concat -safe 0 -i "$tmp\list.txt" -af 'loudnorm=I=-16:TP=-1.5:LRA=11' -ar 44100 -ac 1 -b:a 64k -metadata "title=$($e.title)" -metadata 'artist=Study pocket' -metadata "album=$($cfg.album)" -metadata "track=$($e.n)" $mp3
  if ($LASTEXITCODE) { throw "ffmpeg failed on $mp3" }
  Remove-Item -Recurse -Force $tmp
  '{0}  {1:n1} MB' -f (Split-Path $mp3 -Leaf), ((Get-Item $mp3).Length / 1MB)
}
