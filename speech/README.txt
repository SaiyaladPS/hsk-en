English speech recognition assets for English Quest

The speech check runs locally in the browser with Vosk Browser 0.0.8 and the
Vosk small US English model vosk-model-small-en-us-0.15. It does not upload
recorded microphone audio to an online speech service.

The language model is about 40 MB. Keep model.tar.gz beside vosk.js so the
offline speech recognizer can load it from this folder.

Cloudflare Workers static assets have a 25 MiB per-file limit. The repository
root is deployed as the assets directory, so .assetsignore excludes this model
archive from Cloudflare deployments. Speech recognition will need the model
hosted separately and the app pointed to that URL to work on the deployed site.

Vosk Browser source: https://github.com/ccoreilly/vosk-browser
Vosk English model source: https://alphacephei.com/vosk/models
Both are distributed under Apache License 2.0. See VOSK-BROWSER-COPYING.txt.
