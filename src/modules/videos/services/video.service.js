import { exec } from 'child_process';

export function transcodeVideo(filePath) {
    return new Promise((resolve, reject) => {
        exec(`
            ffmpeg -i ${filePath}
            -profile:v baseline
            -level 3.0
            -hls_time 6
            -hls_list_size 0
            -f hls ${filePath}.m3u8
        `, err => {
            if (err) reject (err);
            resolve();
        });
    });
}





























































