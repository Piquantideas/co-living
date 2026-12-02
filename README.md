# Brand & Grant Questions — Peter

A one-page, bilingual (English / Simplified Chinese) questionnaire from Piquant Ideas for Peter, covering the branding proposal, a business overview and the business plan needed for the EDGE International Branding grant application.

**Link:** https://piquantideas.github.io/co-living/

## How it works

- Answers are kept on the respondent's device as they type, so they can close the page and come back on the same device.
- **Voice typing:** the microphone beside each answer box uses the browser's own speech recognition (Chrome, Edge, Safari) in Mandarin or English. Where it isn't available, the page suggests the phone keyboard's microphone.
- **Submit** sends the answers to the Google Sheet "Peter — Brand & Grant Questions (Responses)" (Drive › Co-living) through the Apps Script in `apps-script/SaveResponses.gs`. Submitting again from the same device updates the same row.
- **Copy answers** puts all answers on the clipboard as text, as a fallback for WhatsApp or email.

The web app URL is set as `SAVE_URL` at the top of the script in `index.html`. If the Apps Script is redeployed as a new deployment, update that URL.

The page is marked `noindex` so search engines don't list it.
