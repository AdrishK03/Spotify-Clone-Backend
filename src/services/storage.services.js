import ImageKit from "imagekit";
import fs from "fs";

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

const uploadFile = async(filePath,fileName)=>{

    try {

        const response = await imagekit.upload({

            file: fs.readFileSync(filePath),

            fileName

        });

        fs.unlinkSync(filePath);

        return response;

    } catch(error){

        console.log(error);

        throw error;
    }
}

export default uploadFile;