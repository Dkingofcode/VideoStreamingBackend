import { generateStreamToken } from "../../drm/services/drm.service";


export function getStream(req, res) {
    const token = generateStreamToken(
        req.params.videoId,
        req.user.email,
    );

    res.json({ streamUrl: `https://cdn.example.com/${req.params.videoId}/master.m3u8?token=${token}`})
}
























