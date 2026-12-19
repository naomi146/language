import App from './App.js';
import { installSound } from './sound.js';
installSound();
const root = document.getElementById('root');
if (root) {
    root.textContent = '';
    ReactDOM.createRoot(root).render(React.createElement(App, null));
}
// 開場小熊至少露臉 1.6 秒，再淡出。
const boot = document.getElementById('boot');
if (boot) {
    const started = window.__bootAt ?? Date.now();
    const wait = Math.max(0, 1600 - (Date.now() - started));
    setTimeout(() => {
        boot.classList.add('out');
        setTimeout(() => boot.remove(), 500);
    }, wait);
}
