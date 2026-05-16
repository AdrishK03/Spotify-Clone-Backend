import express from "express";

import {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums
} from "../controller/music.controller.js";

import { isAuthenticated }
from "../middleware/auth.middleware.js";

import { upload }
from "../middleware/multer.middleware.js";

const musicRoutes = express.Router();


// ===============================
// CREATE MUSIC
// ===============================

musicRoutes.post(
    "/upload",
    isAuthenticated,
    upload.single("music"),
    createMusic
);


// ===============================
// CREATE ALBUM
// ===============================

musicRoutes.post(
    "/album",
    isAuthenticated,
    createAlbum
);


// ===============================
// GET ALL MUSICS
// Artists → only own musics
// Users → all musics
// ===============================

musicRoutes.get(
    "/musics",
    isAuthenticated,
    getAllMusics
);


// ===============================
// GET ALL ALBUMS
// Artists → only own albums
// Users → all albums
// ===============================

musicRoutes.get(
    "/albums",
    isAuthenticated,
    getAllAlbums
);


// ===============================
// TEST ROUTE
// ===============================

musicRoutes.get("/test", (req, res) => {
    res.json({
        success: true,
        message:
        "Music routes working successfully"
    });
});


export default musicRoutes;