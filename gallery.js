function openModal(src) {
    document.getElementById("imgModal").style.display = "flex";
    document.getElementById("modalImg").src = src;
}

function openVideo(src) {
    document.getElementById("videoModal").style.display = "flex";
    document.getElementById("modalVideo").src = src;
}

function closeModal() {
    document.getElementById("imgModal").style.display = "none";
    document.getElementById("videoModal").style.display = "none";

    // 关闭视频时自动停止播放
    document.getElementById("modalVideo").pause();
}