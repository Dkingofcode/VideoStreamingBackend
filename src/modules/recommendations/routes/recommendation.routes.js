import express from 'express';
import { getRecommendations } from '../services/recommendation.service';


const router = express.Router();

router.get('/', async (req, res) => {
    const recommendations = await getRecommendations(
       req.user.vector,
       global.videoVectors
    );
    res.json(recommendations);
});

export default router;


























