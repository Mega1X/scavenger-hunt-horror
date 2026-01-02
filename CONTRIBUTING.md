# Contributing to the Scavenger Hunt ARG

Welcome, students! You can help build this game.
We have designed this project so you can add new "Haunted Locations" and "Clues" without needing to write complex code.

## How to Add a New Location

1.  **Get your credentials** (Video/Image).
    *   Record a video of a location (e.g., The Cafeteria).
    *   Save it in `src/assets/videos/`.
2.  **Edit the Data**.
    *   Open `src/data/locations.json`.
    *   Add a new entry like this:

```json
{
  "id": "cafeteria_1",
  "name": "The Haunted Cafeteria",
  "qrCodeId": "cafe-ghost",
  "videoPath": "/videos/cafeteria_scare.mp4",
  "description": "Don't eat the meatloaf...",
  "clue": "The next key lies where the books sleep."
}
```

3.  **Test it**.
    *   Run `npm run dev` to see your changes in the game!

## Rules
*   Keep it spooky, but safe.
*   No real names of students in the public version.
*   Have fun!
