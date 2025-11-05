import { asyncWrapper } from '../utils/asyncWrapper.js'
import { loginUserService, registerUserService } from '../services/auth.service.js';
import { saveRefreshToken } from '../dao/user.dao.js';
import { createTokens } from '../utils/service.js';
import { cookieConfig } from '../../Config/config.js';

export const userRegister = asyncWrapper(async (req, res) => {
    const { username, email, password } = req.body;

    const user = await registerUserService(username, email, password);

    const { accessToken, refreshToken } = createTokens({ id: user.id });

    const updatedUser = await saveRefreshToken(user.id, refreshToken);

    res
        .status(201)
        .cookie('accessToken', accessToken, cookieConfig)
        .cookie('refreshToken', refreshToken, {...cookieConfig, maxAge: 7 * 24 * 60 * 60 * 1000 })
        .json({
            success: true,
            message: 'User created successfully',
            user
        });
});

export const userLogin = asyncWrapper(async (req, res) => {
    const { email, password } = req.body;

    const user = await loginUserService(email, password);

    const { accessToken, refreshToken } = createTokens({ id: user.id });

    const updatedUser = await saveRefreshToken(user.id, refreshToken);

    res
        .status(200)
        .cookie('accessToken', accessToken, cookieConfig)
        .cookie('refreshToken', refreshToken, {...cookieConfig, maxAge: 7 * 24 * 60 * 60 * 1000 })
        .json({
            success: true,
            message: 'User logged in successfully',
            user
        })
});