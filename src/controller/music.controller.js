import Music from "../models/music.model.js";
import Album from "../models/album.model.js";

import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import uploadFile from "../services/storage.services.js";
import ApiResponse from "../utils/ApiResponse.js";

const createMusic = asyncHandler(async (req, res) => {

    const {
        title,
        uri: bodyUri,
        genre,
        releaseDate,
        album
    } = req.body;

    const user = req.user;

    if (!user) {
        throw new ApiError(401, "Unauthorized");
    }

    if (user.role !== "artist") {
        throw new ApiError(
            403,
            "Only artists can upload music"
        );
    }

    let uri = bodyUri;

    const file = req.file;

    if (!uri) {

        if (!file) {
            throw new ApiError(
                400,
                "Music file or URI required"
            );
        }

        const result = await uploadFile(
            file.path,
            file.originalname
        );

        uri = result?.url;
    }

    if (!title || !uri || !genre) {
        throw new ApiError(
            400,
            "Title, URI and genre are required"
        );
    }

    let existingAlbum = null;

    if (album) {
        existingAlbum = await Album.findById(album);
        if (!existingAlbum) {
            throw new ApiError(
                404,
                "Album not found"
            );
        }
    }

    const music = await Music.create({
        title,
        uri,
        artist: user._id,
        album: existingAlbum?._id || null,
        genre,
        releaseDate:
            releaseDate
            ? new Date(releaseDate)
            : Date.now()
    });

    return res.status(201).json(

        new ApiResponse(
            201,
            music,
            "Music created successfully"
        )
    );
});

const createAlbum = asyncHandler(async (req, res) => {

    const { title } = req.body;
    const user = req.user;
    if (!user) {
        throw new ApiError(401, "Unauthorized");
    }

    if (user.role !== "artist") {
        throw new ApiError(
            403,
            "Only artists can create albums"
        );
    }

    if (!title) {
        throw new ApiError(
            400,
            "Album title required"
        );
    }

    const album = await Album.create({
        title,
        artist: user._id,
        musics:[]
    });

    return res.status(201).json(

        new ApiResponse(
            201,
            album,
            "Album created successfully"
        )
    );
});

const getAllMusics = asyncHandler(async (req, res) => {

    const user = req.user;
    let musics;
    if(user.role === "artist"){
        musics = await Music.find({
            artist: user._id
        })
        .populate("artist", "username email")
        .populate("album", "title");

    } else {
        musics = await Music.find()
        .populate("artist", "username email")
        .populate("album", "title");
    }

    return res.status(200).json(

        new ApiResponse(
            200,
            musics,
            "Musics fetched successfully"
        )
    );
});

const getAllAlbums = asyncHandler(async (req, res) => {

    const user = req.user;
    let albums;
    if(user.role === "artist"){
        albums = await Album.find({
            artist: user._id
        })
        .populate("artist", "username email")
        .populate("musics", "title");

    } else {
        albums = await Album.find()
        .populate("artist", "username email")
        .populate("musics", "title");
    }

    return res.status(200).json(

        new ApiResponse(
            200,
            albums,
            "Albums fetched successfully"
        )
    );
});

export {
    createMusic,
    createAlbum,
    getAllMusics,
    getAllAlbums
};