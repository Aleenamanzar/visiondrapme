
  let video = document.getElementById("video");
  let canvas = document.getElementById("canvas");
  let ctx = canvas.getContext("2d");

  let outfitImg = new Image();
  let detector = null;
  let stream = null;
  let animationId = null;

  async function startCamera() {
    try {
      // ✅ Ask for camera permission
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false
      });
      video.srcObject = stream;

      await loadPoseModel();

      video.onloadedmetadata = () => {
        video.play();
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
        detectPose();
      };
    } catch (err) {
      alert("Camera access denied or unavailable.\nUse HTTPS or localhost.");
      console.error(err);
    }
  }

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      stream = null;
    }
    cancelAnimationFrame(animationId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    video.srcObject = null;
  }

  async function loadPoseModel() {
    const detectorConfig = {
      modelType: poseDetection.movenet.modelType.SINGLEPOSE_LIGHTNING
    };
    detector = await poseDetection.createDetector(
      poseDetection.SupportedModels.MoveNet,
      detectorConfig
    );
  }

  function setOutfit(src) {
    outfitImg = new Image();
    outfitImg.src = src;
  }

  // 🌟 Smooth transition variables
let smoothX = 0, smoothY = 0, smoothW = 100, smoothH = 150;
const lerpSpeed = 0.1; // 0.1 = slower, 0.3 = faster

async function detectPose() {
  if (!detector) return;

  const poses = await detector.estimatePoses(video);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  if (poses.length > 0 && outfitImg.complete) {
    const kp = poses[0].keypoints;
    const leftShoulder = kp.find(p => p.name === 'left_shoulder');
    const rightShoulder = kp.find(p => p.name === 'right_shoulder');
    const leftHip = kp.find(p => p.name === 'left_hip');
    const rightHip = kp.find(p => p.name === 'right_hip');

    if (leftShoulder && rightShoulder && leftHip && rightHip) {
      const shoulderDist = Math.abs(rightShoulder.x - leftShoulder.x);

      // 🔧 Depth-based scaling
      const scaleFactor = 250 / shoulderDist;

      const centerX = (leftShoulder.x + rightShoulder.x) / 2;
      const centerY = (leftShoulder.y + leftHip.y) / 2;

      const targetW = (Math.abs(rightShoulder.x - leftShoulder.x) + 60) * scaleFactor;
      const targetH = (Math.abs(leftHip.y - leftShoulder.y) + 80) * scaleFactor;
      const targetX = centerX - targetW / 2;
      const targetY = leftShoulder.y - 50 * scaleFactor;

      // 📌 Smooth transitions using lerp
      smoothX += (targetX - smoothX) * lerpSpeed;
      smoothY += (targetY - smoothY) * lerpSpeed;
      smoothW += (targetW - smoothW) * lerpSpeed;
      smoothH += (targetH - smoothH) * lerpSpeed;

      ctx.drawImage(outfitImg, smoothX, smoothY, smoothW, smoothH);
    }
  }

  animationId = requestAnimationFrame(detectPose);
}


