#!/usr/bin/env bash
# Writes feed.xml (Spanish), feed-en.xml (English) and index.html from the scripts and the MP3 files.
# Usage: bash podcast/src/feeds.sh   (needs ffprobe)
cd "$(dirname "$0")/.." || exit 1
B=https://gh200-pocket.vercel.app/podcast
rel=2                      # raise it when the audio changes, so podcast apps download it again
for l in es en; do grep "^# " "src/gh200-$l.txt" | tr -d "\r" | sed "s/^# //" | while IFS="|" read -r n s t; do [ -f "gh200-$l-$n-$s.mp3" ] || { echo "missing gh200-$l-$n-$s.mp3" >&2; exit 1; }; done || exit 1; done
eps() { grep '^# ' "src/gh200-$1.txt" | tr -d '\r' | sed 's/^# //'; }
secs() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1" | cut -d. -f1; }
feed() { # lang file title description unit
cat <<X
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>$3</title>
<link>$B</link>
<atom:link href="$B/$2" rel="self" type="application/rss+xml"/>
<language>$1</language>
<description>$4</description>
<itunes:author>Study pocket</itunes:author>
<itunes:image href="$B/cover.jpg"/>
<itunes:category text="Education"/>
<itunes:explicit>false</itunes:explicit>
<itunes:type>serial</itunes:type>
<itunes:block>Yes</itunes:block>
X
eps "$1" | while IFS='|' read -r n slug title; do
f=gh200-$1-$n-$slug.mp3; c=$(awk -F'|' -v n="$n" '/^# /{on=($1=="# "n);next} on&&NF==2{c++} END{print c}' "src/gh200-$1.txt")
cat <<X
<item>
<title>$title</title>
<description>$c $5</description>
<guid isPermaLink="false">gh200-$1-r$rel-$n</guid>
<pubDate>Mon, 28 Dec 2026 12:0$n:00 +0100</pubDate>
<enclosure url="$B/$f" length="$(stat -c %s "$f")" type="audio/mpeg"/>
<itunes:duration>$(secs "$f")</itunes:duration>
<itunes:episode>$n</itunes:episode>
<itunes:explicit>false</itunes:explicit>
</item>
X
done
echo '</channel>'; echo '</rss>'; }
feed es feed.xml 'GH-200 repaso en español' 'Preguntas y respuestas para el examen GH-200 de GitHub Actions, en español y con los términos en inglés. Tras cada pregunta hay una pausa para responder.' 'preguntas con respuesta.' > feed.xml
feed en feed-en.xml 'GH-200 pocket review' 'Hands-free questions and answers for the GitHub Actions GH-200 exam. Each question is followed by a pause to answer.' 'questions with answers.' > feed-en.xml
players() { eps "$1" | while IFS='|' read -r n slug title; do f=gh200-$1-$n-$slug.mp3
echo "<section><h3>$title</h3><audio controls preload=\"none\" src=\"/podcast/$f\" aria-label=\"$title\"></audio><p class=\"mut\">$(( ($(secs "$f") + 30) / 60 )) min</p></section>"; done; }
{ cat <<'X'
<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GH-200 en audio</title>
<style>
:root{color-scheme:light dark;--bg:#fff;--ink:#111;--mut:#666;--line:#ddd;--acc:#c93f00}
@media(prefers-color-scheme:dark){:root{--bg:#0f0f10;--ink:#f2f2f2;--mut:#a5a5a5;--line:#333;--acc:#ff7a3d}}
body{margin:0 auto;max-width:540px;padding:24px 16px 40px;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,sans-serif}
h1{font-size:28px;line-height:1.2;margin:16px 0 4px}h2{font-size:20px;margin:32px 0 4px}h3{font-size:17px;margin:0 0 8px}
p{margin:6px 0}.mut{color:var(--mut);font-size:14px}a{color:var(--acc)}
.go{display:block;background:#ff4f00;color:#111;text-align:center;text-decoration:none;font-weight:700;font-size:18px;padding:18px;border-radius:14px;margin:18px 0 8px}
section{border-top:1px solid var(--line);padding:16px 0}audio{width:100%}code{overflow-wrap:anywhere}
</style></head><body>
<a href="/#gh200">Volver a la app</a>
<h1>GH-200 en audio</h1>
<p>Escucha la pregunta, responde en voz alta durante la pausa y después oye la respuesta.</p>
<h2>Español, con los términos en inglés</h2>
<a class="go" href="podcast://gh200-pocket.vercel.app/podcast/feed.xml">Abrir en Apple Podcasts</a>
<p class="mut">Si no se abre: app Podcasts, Biblioteca, menú •••, Seguir un programa por URL, y pega <code>https://gh200-pocket.vercel.app/podcast/feed.xml</code></p>
<p class="mut">Descarga los episodios y dale a reproducir antes de arrancar.</p>
X
players es
cat <<'X'
<h2 lang="en">English</h2>
<a class="go" lang="en" href="podcast://gh200-pocket.vercel.app/podcast/feed-en.xml">Open in Apple Podcasts</a>
<p class="mut"><code>https://gh200-pocket.vercel.app/podcast/feed-en.xml</code></p>
X
players en
cat <<'X'
<h2>Voces</h2>
<p class="mut">Generadas con <a href="https://github.com/rhasspy/piper">Piper</a>. Español: davefx (CC0) y <a href="https://datashare.ed.ac.uk/handle/10283/574">Sharvard</a> (<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>). Inglés: <a href="https://www.kaggle.com/datasets/roholazandie/ryanspeech">RyanSpeech</a> y <a href="https://ast-astrec.nict.go.jp/en/release/hi-fi-captain/">Hi-Fi-CAPTAIN</a> (<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>, uso no comercial).</p>
</body></html>
X
} > index.html
