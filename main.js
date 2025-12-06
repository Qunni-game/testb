// main.js

let scene, camera, renderer;
let mixer; // 用於播放模型動畫

function init() {
    // 設置場景 (Scene)
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb); // 藍色天空 (初始白天)
    
    // 設置相機 (Camera)
    const aspect = window.innerWidth / window.innerHeight;
    camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
    camera.position.set(0, 5, 10); // 調整相機位置，以便看到場景
    
    // 設置渲染器 (Renderer)
    const canvas = document.getElementById('webgl-canvas');
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // 添加基本光源 (會被後續的晝夜變換取代)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);
    
    // 載入您的 Blender 場景
    loadBlenderScene();
    
    // 監聽窗口大小變化
    window.addEventListener('resize', onWindowResize, false);
    
    // 開始渲染迴圈
    animate();
}

function loadBlenderScene() {
    const loader = new THREE.GLTFLoader();
    
    // 假設您的 .glb 檔案名為 'scene.glb'，且放在網站根目錄下
    const glbPath = 'scene.glb'; 

    loader.load(
        glbPath,
        (gltf) => {
            // 場景載入成功
            const model = gltf.scene;
            scene.add(model);
            
            // 如果場景內有飛機動畫，需要初始化動畫混合器
            if (gltf.animations.length) {
                mixer = new THREE.AnimationMixer(model);
                gltf.animations.forEach((clip) => {
                    mixer.clipAction(clip).play();
                });
            }
            
            console.log('Blender 場景載入成功！');
            // TODO: 在這裡找到草地物件，套用 Shader 材質
        },
        (xhr) => {
            // 載入進度 (可以用來顯示進度條)
            console.log((xhr.loaded / xhr.total * 100) + '% loaded');
        },
        (error) => {
            // 載入失敗
            console.error('載入 GLTF 場景時發生錯誤', error);
        }
    );
}

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const delta = clock.getDelta();
    
    // 更新動畫混合器 (用於飛機動畫)
    if (mixer) {
        mixer.update(delta);
    }
    
    // TODO: 在這裡加入晝夜變換的邏輯 (根據時間調整光源參數)
    // TODO: 在這裡更新草地 Shader 的時間變數 (uTime)
    
    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

init();