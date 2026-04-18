import { Game } from './game.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const game = new Game(canvas);

    // 设置固定画布尺寸
    canvas.width = 1200;
    canvas.height = 800;

    // 初始渲染
    game.render();

    // 处理点击事件 - 直接使用canvas内部坐标
    canvas.addEventListener('click', (event) => {
        const rect = canvas.getBoundingClientRect();
        // 计算缩放比例（canvas实际显示尺寸与内部尺寸的比例）
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        // 将屏幕坐标转换为canvas内部坐标
        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;
        game.handleClick(x, y);
    });

    document.addEventListener('keydown', (event) => {
        if (event.code === 'Space') {
            event.preventDefault();
            game.playSelected();
        }
        if (event.code === 'KeyP') {
            game.pass();
        }
        if (event.code === 'KeyR') {
            game.restart();
        }
    });
});
