import { createUser, findUserByEmail } from '../dao/user.dao.js';
import AppError from '../utils/AppError.js';
import { comparePassword, hashPassword } from '../utils/service.js';

export const registerUserService = async (username, email, password) => {
    if (!username || !email || !password) throw new AppError('All fields are required', 400);

    const isUserExist = await findUserByEmail(email);

    if (isUserExist) throw new AppError('Email address already exists', 400);

    const hashedPassword = await hashPassword(password, 12);

    const user = await createUser({ username, email, hashedPassword });

    return {
        username: user.username,
        email: user.email,
        id: user._id
    };
};

export const loginUserService = async (email, password) => {
    if (!email || !password) throw new AppError('All fields are required', 400);

    const user = await findUserByEmail(email);

    if (!user) throw new AppError('Invalid email or password', 400);

    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) throw new AppError('Invalid email or password', 400);

    return {
        username: user.username,
        email: user.email,
        id: user._id
    };
} 