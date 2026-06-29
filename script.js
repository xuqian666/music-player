/**
 * 现代音乐播放器 - JavaScript 控制逻辑
 * 实现完整的播放控制、进度管理、音量调节和播放列表功能
 */

// 模拟歌曲数据
const playlistData = [
    {
        id: 1,
        title: "Night Dreams",
        artist: "Electronic Vibes",
        album: "Midnight Sessions",
        duration: 225, // 秒
        cover: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23667eea;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23764ba2;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad)'/%3E%3Ccircle cx='100' cy='100' r='60' fill='%23ffffff' opacity='0.2'/%3E%3Ccircle cx='100' cy='100' r='20' fill='%23ffffff' opacity='0.3'/%3E%3C/svg%3E"
    },
    {
        id: 2,
        title: "Summer Breeze",
        artist: "Chill Masters",
        album: "Sunset Collection",
        duration: 198,
        cover: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad2' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f093fb;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23f5576c;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad2)'/%3E%3Ccircle cx='100' cy='100' r='70' fill='%23ffffff' opacity='0.15'/%3E%3C/svg%3E"
    },
    {
        id: 3,
        title: "Urban Lights",
        artist: "City Sounds",
        album: "Downtown Stories",
        duration: 242,
        cover: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad3' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%234facfe;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%2300f2fe;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad3)'/%3E%3Crect x='50' y='50' width='100' height='100' fill='%23ffffff' opacity='0.2'/%3E%3C/svg%3E"
    },
    {
        id: 4,
        title: "Mountain Echo",
        artist: "Nature Beats",
        album: "Wilderness",
        duration: 267,
        cover: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad4' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2343e97b;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%2338f9d7;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad4)'/%3E%3Cpolygon points='100,40 150,120 50,120' fill='%23ffffff' opacity='0.3'/%3E%3C/svg%3E"
    },
    {
        id: 5,
        title: "Starlight Journey",
        artist: "Cosmic Waves",
        album: "Galaxy Dreams",
        duration: 312,
        cover: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3ClinearGradient id='grad5' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23fa709a;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23fee140;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grad5)'/%3E%3Ccircle cx='100' cy='100' r='50' fill='%23ffffff' opacity='0.25'/%3E%3C/svg%3E"
    }
];

class MusicPlayer {
    constructor() {
        // 播放状态
        this.isPlaying = false;
        this.currentTrackIndex = 0;
        this.currentTime = 0;
        this.volume = 75;
        this.isMuted = false;
        this.previousVolume = 75;
        
        // 播放模式
        this.shuffleMode = false;
        this.repeatMode = 'off'; // 'off', 'all', 'one'
        
        // 定时器
        this.playInterval = null;
        
        // DOM 元素
        this.initElements();
        
        // 初始化
        this.init();
    }

    initElements() {
        // 主要元素
        this.albumCover = document.getElementById('albumCover');
        this.songTitle = document.getElementById('songTitle');
        this.artistName = document.getElementById('artistName');
        this.albumName = document.getElementById('albumName');
        
        // 进度条元素
        this.progressContainer = document.getElementById('progressContainer');
        this.progressFill = document.getElementById('progressFill');
        this.currentTimeEl = document.getElementById('currentTime');
        this.totalTimeEl = document.getElementById('totalTime');
        
        // 控制按钮
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.repeatBtn = document.getElementById('repeatBtn');
        this.repeatIndicator = document.getElementById('repeatIndicator');
        
        // 音量控制
        this.volumeBtn = document.getElementById('volumeBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.volumeHighIcon = this.volumeBtn.querySelector('.volume-high');
        this.volumeMuteIcon = this.volumeBtn.querySelector('.volume-mute');
        
        // 播放列表
        this.playlistToggle = document.getElementById('playlistToggle');
        this.playlistPanel = document.getElementById('playlistPanel');
        this.playlistContent = document.getElementById('playlistContent');
        this.closePlaylist = document.getElementById('closePlaylist');
        this.overlay = document.getElementById('overlay');
        this.playlistCount = document.getElementById('playlistCount');
        
        // 播放/暂停图标
        this.playIcon = this.playBtn.querySelector('.play-icon');
        this.pauseIcon = this.playBtn.querySelector('.pause-icon');
    }

    init() {
        // 绑定事件
        this.bindEvents();
        
        // 加载初始歌曲
        this.loadTrack(this.currentTrackIndex);
        
        // 更新播放列表显示
        this.renderPlaylist();
        
        // 更新时间显示
        this.updateTotalTime();
    }

    bindEvents() {
        // 播放/暂停按钮
        this.playBtn.addEventListener('click', () => this.togglePlay());
        
        // 上一曲/下一曲
        this.prevBtn.addEventListener('click', () => this.playPrevious());
        this.nextBtn.addEventListener('click', () => this.playNext());
        
        // 随机播放
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        
        // 循环模式
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        
        // 音量控制
        this.volumeBtn.addEventListener('click', () => this.toggleMute());
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // 进度条点击和拖动
        this.progressContainer.addEventListener('click', (e) => this.seekTo(e));
        
        // 播放列表
        this.playlistToggle.addEventListener('click', () => this.togglePlaylist(true));
        this.closePlaylist.addEventListener('click', () => this.togglePlaylist(false));
        this.overlay.addEventListener('click', () => this.togglePlaylist(false));
        
        // 键盘快捷键
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    loadTrack(index) {
        const track = playlistData[index];
        
        // 更新 UI
        this.songTitle.textContent = track.title;
        this.artistName.textContent = track.artist;
        this.albumName.textContent = track.album;
        this.albumCover.src = track.cover;
        
        // 重置时间
        this.currentTime = 0;
        this.updateProgress();
        this.updateTimeDisplay();
        
        // 更新播放列表高亮
        this.updatePlaylistHighlight();
        
        // 自动播放
        if (this.isPlaying) {
            this.startPlayback();
        }
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        this.playIcon.style.display = 'none';
        this.pauseIcon.style.display = 'block';
        this.albumCover.classList.add('playing');
        this.startPlayback();
    }

    pause() {
        this.isPlaying = false;
        this.playIcon.style.display = 'block';
        this.pauseIcon.style.display = 'none';
        this.albumCover.classList.remove('playing');
        this.stopPlayback();
    }

    startPlayback() {
        this.stopPlayback(); // 清除之前的定时器
        
        // 模拟播放进度
        this.playInterval = setInterval(() => {
            this.currentTime++;
            
            if (this.currentTime >= playlistData[this.currentTrackIndex].duration) {
                this.handleTrackEnd();
            } else {
                this.updateProgress();
                this.updateTimeDisplay();
            }
        }, 1000);
    }

    stopPlayback() {
        if (this.playInterval) {
            clearInterval(this.playInterval);
            this.playInterval = null;
        }
    }

    handleTrackEnd() {
        switch (this.repeatMode) {
            case 'one':
                this.currentTime = 0;
                this.updateProgress();
                this.updateTimeDisplay();
                break;
            case 'all':
                this.playNext();
                break;
            default:
                if (this.currentTrackIndex < playlistData.length - 1) {
                    this.playNext();
                } else {
                    this.pause();
                    this.currentTime = 0;
                    this.updateProgress();
                    this.updateTimeDisplay();
                }
        }
    }

    playPrevious() {
        if (this.currentTime > 3) {
            // 如果播放超过 3 秒，回到开头
            this.currentTime = 0;
            this.updateProgress();
            this.updateTimeDisplay();
        } else {
            // 否则播放上一曲
            if (this.shuffleMode) {
                this.currentTrackIndex = Math.floor(Math.random() * playlistData.length);
            } else {
                this.currentTrackIndex = (this.currentTrackIndex - 1 + playlistData.length) % playlistData.length;
            }
            this.loadTrack(this.currentTrackIndex);
            if (this.isPlaying) {
                this.startPlayback();
            }
        }
    }

    playNext() {
        if (this.shuffleMode) {
            let newIndex;
            do {
                newIndex = Math.floor(Math.random() * playlistData.length);
            } while (newIndex === this.currentTrackIndex && playlistData.length > 1);
            this.currentTrackIndex = newIndex;
        } else {
            this.currentTrackIndex = (this.currentTrackIndex + 1) % playlistData.length;
        }
        this.loadTrack(this.currentTrackIndex);
        if (this.isPlaying) {
            this.startPlayback();
        }
    }

    toggleShuffle() {
        this.shuffleMode = !this.shuffleMode;
        this.shuffleBtn.style.color = this.shuffleMode ? 'var(--accent-color)' : 'var(--text-primary)';
        this.shuffleBtn.style.background = this.shuffleMode 
            ? 'rgba(240, 147, 251, 0.2)' 
            : 'rgba(255, 255, 255, 0.1)';
    }

    toggleRepeat() {
        const modes = ['off', 'all', 'one'];
        const currentIndex = modes.indexOf(this.repeatMode);
        this.repeatMode = modes[(currentIndex + 1) % modes.length];
        
        // 更新 UI
        this.repeatBtn.style.color = this.repeatMode !== 'off' 
            ? 'var(--accent-color)' 
            : 'var(--text-primary)';
        this.repeatBtn.style.background = this.repeatMode !== 'off'
            ? 'rgba(240, 147, 251, 0.2)'
            : 'rgba(255, 255, 255, 0.1)';
        
        // 显示单曲循环指示器
        if (this.repeatMode === 'one') {
            this.repeatIndicator.classList.add('active');
        } else {
            this.repeatIndicator.classList.remove('active');
        }
    }

    setVolume(value) {
        this.volume = parseInt(value);
        this.volumeSlider.value = this.volume;
        
        // 更新音量图标
        if (this.volume === 0) {
            this.volumeHighIcon.style.display = 'none';
            this.volumeMuteIcon.style.display = 'block';
        } else {
            this.volumeHighIcon.style.display = 'block';
            this.volumeMuteIcon.style.display = 'none';
        }
        
        this.isMuted = false;
    }

    toggleMute() {
        if (this.isMuted) {
            this.setVolume(this.previousVolume);
        } else {
            this.previousVolume = this.volume;
            this.setVolume(0);
        }
    }

    seekTo(event) {
        const rect = this.progressContainer.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const width = rect.width;
        const percentage = clickX / width;
        
        const trackDuration = playlistData[this.currentTrackIndex].duration;
        this.currentTime = Math.floor(percentage * trackDuration);
        
        this.updateProgress();
        this.updateTimeDisplay();
    }

    updateProgress() {
        const trackDuration = playlistData[this.currentTrackIndex].duration;
        const percentage = (this.currentTime / trackDuration) * 100;
        this.progressFill.style.width = `${percentage}%`;
    }

    updateTimeDisplay() {
        this.currentTimeEl.textContent = this.formatTime(this.currentTime);
    }

    updateTotalTime() {
        const trackDuration = playlistData[this.currentTrackIndex].duration;
        this.totalTimeEl.textContent = this.formatTime(trackDuration);
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    togglePlaylist(show) {
        if (show) {
            this.playlistPanel.classList.add('active');
            this.overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            this.playlistPanel.classList.remove('active');
            this.overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    renderPlaylist() {
        this.playlistContent.innerHTML = '';
        this.playlistCount.textContent = playlistData.length;
        
        playlistData.forEach((track, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            if (index === this.currentTrackIndex) {
                item.classList.add('active');
            }
            item.dataset.index = index;
            
            item.innerHTML = `
                <div class="playlist-item-number">${index + 1}</div>
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${track.title}</div>
                    <div class="playlist-item-artist">${track.artist}</div>
                </div>
                <div class="playlist-item-duration">${this.formatTime(track.duration)}</div>
                <div class="playlist-item-active-indicator"></div>
            `;
            
            item.addEventListener('click', () => {
                this.currentTrackIndex = index;
                this.loadTrack(this.currentTrackIndex);
                this.play();
                this.togglePlaylist(false);
            });
            
            this.playlistContent.appendChild(item);
        });
    }

    updatePlaylistHighlight() {
        const items = this.playlistContent.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            if (index === this.currentTrackIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // 滚动到当前歌曲
        const activeItem = this.playlistContent.querySelector('.playlist-item.active');
        if (activeItem) {
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // 更新总时间显示
        this.updateTotalTime();
    }

    handleKeyboard(event) {
        switch (event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.playPrevious();
                break;
            case 'ArrowRight':
                event.preventDefault();
                this.playNext();
                break;
            case 'ArrowUp':
                event.preventDefault();
                this.setVolume(Math.min(100, this.volume + 5));
                break;
            case 'ArrowDown':
                event.preventDefault();
                this.setVolume(Math.max(0, this.volume - 5));
                break;
            case 'KeyM':
                event.preventDefault();
                this.toggleMute();
                break;
            case 'KeyS':
                event.preventDefault();
                this.toggleShuffle();
                break;
            case 'KeyR':
                event.preventDefault();
                this.toggleRepeat();
                break;
            case 'KeyP':
                event.preventDefault();
                this.togglePlaylist(!this.playlistPanel.classList.contains('active'));
                break;
        }
    }
}

// 初始化播放器
document.addEventListener('DOMContentLoaded', () => {
    const player = new MusicPlayer();
    
    // 暴露给全局以便调试
    window.musicPlayer = player;
});
