export const DEFAULT_N8N_JSON = `{
  "nodes": [
    {
      "parameters": {
        "executeOnce": false,
        "command": "=/n8n/venv/bin/yt-dlp --write-auto-sub --sub-lang en --skip-download --output \\"/n8n/storage/{{ $json.body.bt }}\\" \\"{{ $json.body.url }}\\" && cat /n8n/storage/{{ $json.body.bt }}.en.vtt"
      },
      "type": "n8n-nodes-base.executeCommand",
      "typeVersion": 1,
      "position": [
        112,
        -64
      ],
      "id": "e8791b7f-8dad-4fa6-81d0-de8601df28ff",
      "name": "1. Get Subtitles (No Download)"
    }
  ],
  "connections": {
    "1. Get Subtitles (No Download)": {
      "main": [
        []
      ]
    }
  },
  "pinData": {},
  "meta": {
    "instanceId": "44bccb1343e88ea97cdafe61adc827c6922fdbbe0e827c8e56415f72e15e6e51"
  }
}`;

export const DEFAULT_PROMPT = "Modify this node to download subtitles for ALL available languages instead of just English. Ensure they are stored locally in the output directory. Do not output the file content to stdout, just confirm download.";
