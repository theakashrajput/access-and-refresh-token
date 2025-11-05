import userModel from "../models/user.model.js";

export const createUser = async (data) => {
    return await userModel.create({
        username: data.username,
        email: data.email,
        password: data.hashedPassword
    });
};

export const findUserByEmail = async (email) => {
    return await userModel.findOne({ email });
}

export const findUserById = async (id) => {
    return await userModel.findOne({ _id: id });
}

export const saveRefreshToken = async (payload, refreshToken) => {
    const updated = await userModel.findOneAndUpdate({ _id: payload }, { refreshToken }, { new: true });
    return updated ? true : false;
}