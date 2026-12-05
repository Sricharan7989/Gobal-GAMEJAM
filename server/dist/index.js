import { createApp } from "./app.js";
const port = Number(process.env.PORT ?? 4000);
createApp().listen(port, () => {
    console.log(`Global Game Jam API listening on port ${port}`);
});
