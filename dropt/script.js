let scene, camera, renderer, globe, marker;
let isRotating = true;
let isDragging = false;
const GLOBE_RADIUS = 2;

// At the start of your script.js file
if (!THREE) {
    console.error('Three.js not loaded!');
}

// Initialize Three.js scene
function init() {
    console.log('Initializing...');
    scene = new THREE.Scene();
    console.log('Scene created');
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    console.log('Camera created');
    renderer = new THREE.WebGLRenderer();
    console.log('Renderer created');
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('container').prepend(renderer.domElement);
    console.log('Renderer added to DOM');

    // Create globe
    const geometry = new THREE.SphereGeometry(GLOBE_RADIUS, 32, 32);
    console.log('Geometry created');
    const texture = new THREE.TextureLoader().load('earth_texture.jpg');
    console.log('Texture loading...');
    const material = new THREE.MeshPhongMaterial({ map: texture });
    console.log('Material created');
    globe = new THREE.Mesh(geometry, material);
    console.log('Globe mesh created');
    scene.add(globe);
    console.log('Globe added to scene');

    // Add lighting
    const light = new THREE.PointLight(0xffffff, 1, 100);
    light.position.set(10, 10, 10);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0x333333));

    camera.position.z = 5;

    // Event listeners
    renderer.domElement.addEventListener('click', toggleRotation);
    renderer.domElement.addEventListener('dblclick', startRotation);
    renderer.domElement.addEventListener('mousedown', startDragging);
    renderer.domElement.addEventListener('mouseup', stopDragging);
    renderer.domElement.addEventListener('mousemove', dragGlobe);

    document.getElementById('hereButton').addEventListener('click', addLocationMarker);
}

function animate() {
    requestAnimationFrame(animate);
    if (isRotating && !isDragging) {
        globe.rotation.y += 0.005;
    }
    renderer.render(scene, camera);
}

function toggleRotation() {
    if (!isDragging) {
        isRotating = !isRotating;
    }
}

function startRotation() {
    isRotating = true;
}

function startDragging(event) {
    isDragging = true;
}

function stopDragging() {
    isDragging = false;
}

function dragGlobe(event) {
    if (isDragging) {
        globe.rotation.y += event.movementX * 0.005;
        globe.rotation.x += event.movementY * 0.005;
    }
}

function addLocationMarker() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            // Convert lat/lon to 3D coordinates
            const phi = (90 - lat) * (Math.PI / 180);
            const theta = (lon + 180) * (Math.PI / 180);
            const x = -(GLOBE_RADIUS * Math.sin(phi) * Math.cos(theta));
            const y = GLOBE_RADIUS * Math.cos(phi);
            const z = GLOBE_RADIUS * Math.sin(phi) * Math.sin(theta);

            // Create marker
            if (marker) scene.remove(marker);
            const markerGeometry = new THREE.SphereGeometry(0.05, 16, 16);
            const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });
            marker = new THREE.Mesh(markerGeometry, markerMaterial);
            marker.position.set(x, y, z);
            scene.add(marker);

            // Add click event to marker
            marker.callback = showProfile;
        });
    }
}

function showProfile() {
    const profileWindow = document.getElementById('profileWindow');
    profileWindow.style.display = 'block';
    
    // Initialize OpenStreetMap with Leaflet
    navigator.geolocation.getCurrentPosition(position => {
        const currentLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
        };

        // Initialize map if it doesn't exist
        if (!window.map) {
            window.map = L.map('mapContainer').setView([currentLocation.lat, currentLocation.lng], 15);
            
            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(window.map);
        } else {
            window.map.setView([currentLocation.lat, currentLocation.lng], 15);
        }

        // Add or update marker
        if (window.locationMarker) {
            window.locationMarker.setLatLng([currentLocation.lat, currentLocation.lng]);
        } else {
            window.locationMarker = L.marker([currentLocation.lat, currentLocation.lng])
                .addTo(window.map)
                .bindPopup(`
                    <h3>Current Location</h3>
                    <p>Latitude: ${currentLocation.lat}</p>
                    <p>Longitude: ${currentLocation.lng}</p>
                `)
                .openPopup();
        }

        // Initialize or get path
        if (!window.tracePath) {
            window.tracePath = L.polyline([[currentLocation.lat, currentLocation.lng]], {
                color: 'red',
                weight: 3
            }).addTo(window.map);
        }

        // Watch position and update path
        navigator.geolocation.watchPosition(position => {
            const newLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            // Update path
            const currentPath = window.tracePath.getLatLngs();
            currentPath.push([newLocation.lat, newLocation.lng]);
            window.tracePath.setLatLngs(currentPath);

            // Update marker position and popup
            window.locationMarker.setLatLng([newLocation.lat, newLocation.lng]);
            window.locationMarker.setPopupContent(`
                <h3>Current Location</h3>
                <p>Latitude: ${newLocation.lat}</p>
                <p>Longitude: ${newLocation.lng}</p>
            `);
        });
    });
}

init();
animate();
console.log('Script loaded'); 