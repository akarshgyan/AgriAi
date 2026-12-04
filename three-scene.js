/* =========================================================
   AGRIAI — THREE.JS FARM VISUALIZATION
   File: animations/three-scene.js

   Purpose:
   - Interactive 3D farm terrain
   - Crop visualization
   - Soil grid
   - Water/irrigation visualization
   - Mouse interaction

   Three.js is kept completely separate from
   normal website logic and other animation libraries.
========================================================= */


document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       01. CHECK THREE.JS
    ===================================================== */

    if (typeof THREE === "undefined") {

        console.warn(
            "Three.js is not loaded."
        );

        return;

    }


    /* =====================================================
       02. CREATE CONTAINER
    ===================================================== */

    const technologyVisual =
        document.querySelector(".technology-visual");


    if (!technologyVisual) {
        return;
    }


    const oldAiCore =
        technologyVisual.querySelector(".ai-core");

    if (oldAiCore) {
        oldAiCore.style.display = "none";
    }


    /* =====================================================
       03. CREATE THREE.JS CONTAINER
    ===================================================== */

    const sceneContainer =
        document.createElement("div");

    sceneContainer.className =
        "three-farm-container";


    technologyVisual.appendChild(
        sceneContainer
    );



    /* =====================================================
       04. SCENE
    ===================================================== */

    const scene =
        new THREE.Scene();


    scene.background =
        new THREE.Color(0x07110d);


    /* =====================================================
       05. CAMERA
    ===================================================== */

    const camera =
        new THREE.PerspectiveCamera(

            45,

            technologyVisual.clientWidth /
            technologyVisual.clientHeight,

            0.1,

            1000

        );


    camera.position.set(
        7,
        6,
        8
    );


    camera.lookAt(
        0,
        0,
        0
    );


    /* =====================================================
       06. RENDERER
    ===================================================== */

    const renderer =
        new THREE.WebGLRenderer({

            antialias: true,

            alpha: true

        });


    renderer.setPixelRatio(
        Math.min(
            window.devicePixelRatio,
            2
        )
    );


    renderer.setSize(
        technologyVisual.clientWidth,
        technologyVisual.clientHeight
    );


    renderer.shadowMap.enabled =
        true;


    sceneContainer.appendChild(
        renderer.domElement
    );


    /* =====================================================
       07. LIGHTING
    ===================================================== */

    const ambientLight =
        new THREE.AmbientLight(
            0xffffff,
            1.5
        );


    scene.add(
        ambientLight
    );


    const directionalLight =
        new THREE.DirectionalLight(
            0xffffff,
            2
        );


    directionalLight.position.set(
        5,
        10,
        5
    );


    directionalLight.castShadow =
        true;


    scene.add(
        directionalLight
    );


    /* =====================================================
       08. FARM TERRAIN
    ===================================================== */

    const terrainGeometry =
        new THREE.PlaneGeometry(
            8,
            8,
            20,
            20
        );


    const terrainMaterial =
        new THREE.MeshStandardMaterial({

            color: 0x18341f,

            roughness: 0.9,

            metalness: 0

        });


    const terrain =
        new THREE.Mesh(
            terrainGeometry,
            terrainMaterial
        );


    terrain.rotation.x =
        -Math.PI / 2;


    terrain.receiveShadow =
        true;


    scene.add(
        terrain
    );


    /* =====================================================
       09. FARM GRID
    ===================================================== */

    const grid =
        new THREE.GridHelper(

            8,

            16,

            0x72d572,

            0x21442a

        );


    grid.position.y =
        0.02;


    scene.add(
        grid
    );


    /* =====================================================
       10. CROP ROWS
    ===================================================== */

    const cropMaterial =
        new THREE.MeshStandardMaterial({

            color: 0x72d572,

            roughness: 0.7

        });


    const cropGroup =
        new THREE.Group();


    for (
        let row = -3;
        row <= 3;
        row += 1
    ) {

        for (
            let column = -3;
            column <= 3;
            column += 1
        ) {

            const cropGeometry =
                new THREE.ConeGeometry(
                    0.12,
                    0.45,
                    6
                );


            const crop =
                new THREE.Mesh(
                    cropGeometry,
                    cropMaterial
                );


            crop.position.set(

                column * 0.75,

                0.25,

                row * 0.75

            );


            crop.castShadow =
                true;


            cropGroup.add(
                crop
            );

        }

    }


    scene.add(
        cropGroup
    );


    /* =====================================================
       11. WATER CHANNEL
    ===================================================== */

    const waterGeometry =
        new THREE.BoxGeometry(
            6.5,
            0.035,
            0.16
        );


    const waterMaterial =
        new THREE.MeshStandardMaterial({

            color: 0x5fb8b0,

            transparent: true,

            opacity: 0.7,

            roughness: 0.2,

            metalness: 0.2

        });


    const waterChannel =
        new THREE.Mesh(
            waterGeometry,
            waterMaterial
        );


    waterChannel.position.set(
        0,
        0.07,
        0
    );


    scene.add(
        waterChannel
    );


    /* =====================================================
       12. AI DATA NODES
    ===================================================== */

    const nodeMaterial =
        new THREE.MeshBasicMaterial({

            color: 0x9bea91

        });


    const nodeGroup =
        new THREE.Group();


    const nodePositions = [

        [-3, 0.15, -3],

        [3, 0.15, -3],

        [-3, 0.15, 3],

        [3, 0.15, 3],

        [0, 0.15, 0]

    ];


    nodePositions.forEach(
        (position) => {

            const nodeGeometry =
                new THREE.SphereGeometry(
                    0.08,
                    16,
                    16
                );


            const node =
                new THREE.Mesh(
                    nodeGeometry,
                    nodeMaterial
                );


            node.position.set(
                position[0],
                position[1],
                position[2]
            );


            nodeGroup.add(
                node
            );

        }
    );


    scene.add(
        nodeGroup
    );


    /* =====================================================
       13. DATA CONNECTION LINES
    ===================================================== */

    const lineMaterial =
        new THREE.LineBasicMaterial({

            color: 0x72d572,

            transparent: true,

            opacity: 0.35

        });


    nodePositions.forEach(
        (position) => {

            const points = [

                new THREE.Vector3(
                    position[0],
                    0.15,
                    position[2]
                ),

                new THREE.Vector3(
                    0,
                    0.15,
                    0
                )

            ];


            const lineGeometry =
                new THREE.BufferGeometry()
                    .setFromPoints(points);


            const line =
                new THREE.Line(
                    lineGeometry,
                    lineMaterial
                );


            scene.add(
                line
            );

        }
    );


    /* =====================================================
       14. MOUSE INTERACTION
    ===================================================== */

    let mouseX = 0;

    let mouseY = 0;


    technologyVisual.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                technologyVisual.getBoundingClientRect();


            mouseX =
                (
                    event.clientX -
                    rect.left -
                    rect.width / 2
                ) /
                rect.width;


            mouseY =
                (
                    event.clientY -
                    rect.top -
                    rect.height / 2
                ) /
                rect.height;

        }
    );


    technologyVisual.addEventListener(
        "mouseleave",
        () => {

            mouseX = 0;

            mouseY = 0;

        }
    );


    /* =====================================================
       15. ANIMATION LOOP
    ===================================================== */

    const clock =
        new THREE.Clock();


    function animate() {

        requestAnimationFrame(
            animate
        );


        const elapsed =
            clock.getElapsedTime();


        /* -----------------------------------------------
           Crop movement
        ------------------------------------------------ */

        cropGroup.children.forEach(
            (crop, index) => {

                crop.rotation.y =
                    Math.sin(
                        elapsed * 0.8 +
                        index
                    ) * 0.08;

            }
        );


        /* -----------------------------------------------
           Data node pulse
        ------------------------------------------------ */

        nodeGroup.children.forEach(
            (node, index) => {

                const pulse =
                    1 +
                    Math.sin(
                        elapsed * 2 +
                        index
                    ) * 0.25;


                node.scale.set(
                    pulse,
                    pulse,
                    pulse
                );

            }
        );


        /* -----------------------------------------------
           Interactive camera
        ------------------------------------------------ */

        camera.position.x +=
            (
                7 +
                mouseX * 2 -
                camera.position.x
            ) * 0.025;


        camera.position.y +=
            (
                6 -
                mouseY * 1.5 -
                camera.position.y
            ) * 0.025;


        camera.lookAt(
            0,
            0,
            0
        );


        renderer.render(
            scene,
            camera
        );

    }


    animate();


    /* =====================================================
       16. RESPONSIVE RESIZE
    ===================================================== */

    function resizeScene() {

        const width =
            technologyVisual.clientWidth;

        const height =
            technologyVisual.clientHeight;


        if (
            width === 0 ||
            height === 0
        ) {
            return;
        }


        camera.aspect =
            width / height;


        camera.updateProjectionMatrix();


        renderer.setSize(
            width,
            height
        );

    }


    window.addEventListener(
        "resize",
        resizeScene
    );


    resizeScene();


    /* =====================================================
       17. INITIALIZATION
    ===================================================== */

    console.log(
        "AgriAI Three.js farm scene initialized."
    );

});