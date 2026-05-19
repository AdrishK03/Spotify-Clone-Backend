import asyncHandler from '../utils/asyncHandler.js';
import ApiError from '../utils/ApiError.js';
import ApiResponse from '../utils/ApiResponse.js';
import User from '../models/user.model.js';

const registerUser = asyncHandler(async(req,res) =>{
    const {username, email, password, fullname, role = "user"} = req.body;

    if([username,email,password,fullname,role].some((field) => field?.trim() === "")){
        throw new ApiError(400,"All fields are required")
    }
    const existingUser = await User.findOne({
        $or: [{email},
             {username} ]
    })
    if(existingUser){
        throw new ApiError(400,"Username or email already exists")
        return;
    }
    const user = await User.create({
        username,
        email,
        fullname,
        password,
        role

    })
    const createdUser = await User.findOne({_id : user.id}).select("-password -refreshToken");
    if(!createdUser){
        throw new ApiError(500,"Something went wrong while registering")
    }
    const token = createdUser.generateJWT();
    
    res.cookie("accessToken",token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })
    return res.status(201).json(
        new ApiResponse(201,createdUser,"User is created successfully!")
    )
})

const loginUser = asyncHandler(async(req,res) =>{
    const {email, password,username} = req.body;

    if(!email || !password){
        throw new ApiError(400,"Email and password are required")
    }
    const user = await User.findOne({
        $or:[{email},
             {username}]
    }).select("-password -refreshToken");
    if(!user){
        throw new ApiError(401,"Invalid email or password")
    }
    const isPasswordValid = await user.isPasswordCorrect(password);
    if(!isPasswordValid){
        throw new ApiError(401,"Invalid email or password")
    }
    const token = user.generateJWT();
    
    res.cookie("accessToken",token,{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })
    return (
        new ApiResponse(200,user,"User logged in successfully!")
    )
})

const logoutUser = asyncHandler(async (req, res) => {
    res.clearCookie('accessToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
    });

    return (
        new ApiResponse(200, null, 'User logged out successfully')
    );
});

const getCurrentUser = asyncHandler(async(req,res) => {

    return (
        new ApiResponse(200,req.user,"Current user fetched successfully")
    )
})

export { registerUser, loginUser, logoutUser, getCurrentUser }
