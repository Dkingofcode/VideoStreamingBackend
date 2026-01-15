import multer from 'multer';
import { transcodeVideo } from '../services/video.service';

const upload = multer({ dest: '/uploads/' });

export const uploadVideo = [
    upload.single('video'),
    async (req, res) => {
        await transcodeVideo(req.file.path);
        res.json({ message: 'Video processing started' });
    }
]