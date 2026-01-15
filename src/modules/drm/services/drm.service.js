import jwt from 'jsonwebtoken';

export function generateStreamToken(videoId, userId) {
    return jwt.sign(
        {videoId, userId },
        process.env.DRM_SECRET,
        { expiresIn: '5m' }
    );
}