// import express from "express";
// import path from "path";

// import { ENV } from "./lib/env.js";

// const app = express();

// const __dirname = path.resolve();

// app.get("/health", (req, res) => {
//     res.status(200).json({ msg: "api is up and running" });
// });

// app.get("/books", (req, res) => {
//     res.status(200).json({ msg: "this is the book end point" });
// });






// // make our app ready for deployment
// if (ENV.NODE_ENV === "deployment") {
//     app.use(express.static(path.join(__dirname, "../frontend/dist")));

//     app.get("/{*any}", (req, res) => {
//         res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
//     });
// }

// app.listen(ENV.PORT, () => console.log("Server is running on port:", ENV.PORT));

import express from "express";
import path from "path";
import { ENV } from "./lib/env.js";

const app = express();

const __dirname = path.resolve();

// TEST ROUTES




app.get("/health", (req, res) => {
    res.status(200).json({ msg: "api is up and running" });
});

app.get("/books", (req, res) => {
    res.status(200).json({ msg: "this is the book end point" });
});

// Deployment mode
if (ENV.NODE_ENV === "PRODUCTION") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    // WILDCARD FIX
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    });
}

app.listen(ENV.PORT, () =>
    console.log("Server is running on port:", ENV.PORT)
);