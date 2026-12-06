English speech recognition assets for English Quest

The speech check runs locally in the browser with Vosk Browser 0.0.8 and the
Vosk small US English model vosk-model-small-en-us-0.15. It does not upload
recorded microphone audio to an online speech service.

The language model is about 40 MB and is stored as model.tar.gz.part1 and
model.tar.gz.part2. The browser joins the parts before loading Vosk.

Cloudflare Workers static assets have a 25 MiB per-file limit. The repository
root is deployed as the assets directory, so model.tar.gz is excluded by
.assetsignore and the two smaller parts are deployed instead.

Vosk Browser source: https://github.com/ccoreilly/vosk-browser
Vosk English model source: https://alphacephei.com/vosk/models
Both are distributed under Apache License 2.0. See VOSK-BROWSER-COPYING.txt.
