import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import '../App.css';

// Define isMobile function first
const isMobile = () => {
  return window.innerWidth <= 768;
};

function Globe() {
  const containerRef = useRef(null);
  const globeRef = useRef(null);
  const markerRef = useRef(null);
  const isRotatingRef = useRef(true);
  const isDraggingRef = useRef(false);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const navigate = useNavigate();

  const GLOBE_RADIUS = isMobile() ? 0.8 : 1;
  const SEGMENTS = isMobile() ? 48 : 64;

  const createStars = () => {
    const starsGeometry = new THREE.BufferGeometry();
    const starsVertices = [];
    const starColors = [];
    
    const starCount = isMobile() ? 3000 : 6000;
    const distanceRange = isMobile() ? 400 : 600;
    
    for (let i = 0; i < starCount; i++) {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const distance = distanceRange * Math.random() + 200;
      
      const x = distance * Math.sin(phi) * Math.cos(theta);
      const y = distance * Math.sin(phi) * Math.sin(theta);
      const z = distance * Math.cos(phi);
      
      starsVertices.push(x, y, z);

      const colorChoice = Math.random();
      if (colorChoice > 0.995) {
        starColors.push(1, 0.8, 0.8);
      } else if (colorChoice > 0.99) {
        starColors.push(0.8, 0.8, 1);
      } else if (colorChoice > 0.985) {
        starColors.push(1, 1, 0.8);
      } else {
        starColors.push(0.9, 0.9, 1);
      }
    }
    
    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    starsGeometry.setAttribute('color', new THREE.Float32BufferAttribute(starColors, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
      size: isMobile() ? 1.8 : 1.4,
      transparent: true,
      opacity: 0.8,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    });
    
    return new THREE.Points(starsGeometry, starsMaterial);
  };

  const createMeteor = (direction = 'random') => {
    const meteorGroup = new THREE.Group();

    // Smaller, more realistic meteor head
    const meteorGeometry = new THREE.SphereGeometry(0.03, 8, 8);
    const meteorMaterial = new THREE.MeshPhongMaterial({
      color: 0xff4400,
      emissive: 0xff2200,
      emissiveIntensity: 1.5,
      shininess: 30
    });
    const meteor = new THREE.Mesh(meteorGeometry, meteorMaterial);
    meteorGroup.add(meteor);

    // More realistic trail
    const trailGeometry = new THREE.BufferGeometry();
    const trailPositions = [];
    const trailColors = [];
    const numPoints = 20;
    
    for (let i = 0; i < numPoints; i++) {
      const spread = Math.pow(i / numPoints, 2) * 0.02;
      for (let j = 0; j < 3; j++) {
        const offset = (Math.random() - 0.5) * spread;
        trailPositions.push(-i * 0.05, offset, offset);
        const alpha = Math.pow(1 - (i / numPoints), 2);
        trailColors.push(1, 0.3 * alpha, 0.1 * alpha);
      }
    }

    trailGeometry.setAttribute('position', new THREE.Float32BufferAttribute(trailPositions, 3));
    trailGeometry.setAttribute('color', new THREE.Float32BufferAttribute(trailColors, 3));

    const trailMaterial = new THREE.PointsMaterial({
      size: 0.02,
      transparent: true,
      opacity: 0.6,
      vertexColors: true,
      blending: THREE.AdditiveBlending
    });

    const trail = new THREE.Points(trailGeometry, trailMaterial);
    meteorGroup.add(trail);

    // Random starting position in all directions
    const phi = Math.random() * Math.PI * 2;
    const theta = Math.random() * Math.PI;
    const radius = 15;
    
    meteorGroup.position.set(
      radius * Math.sin(theta) * Math.cos(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(theta)
    );

    // Point towards random point near globe
    const targetPoint = new THREE.Vector3(
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4,
      (Math.random() - 0.5) * 4
    );
    meteorGroup.lookAt(targetPoint);

    return meteorGroup;
  };

  const createSatellite = () => {
    const satelliteGroup = new THREE.Group();
    
    // Main body
    const bodyGeometry = new THREE.CylinderGeometry(0.05, 0.05, 0.2, 8);
    const bodyMaterial = new THREE.MeshPhongMaterial({
        color: 0xdddddd,
        shininess: 50
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.rotation.z = Math.PI / 2;
    satelliteGroup.add(body);

    // Solar panels
    const panelGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.01);
    const panelMaterial = new THREE.MeshPhongMaterial({
        color: 0x2244aa,
        shininess: 100
    });
    
    const leftPanel = new THREE.Mesh(panelGeometry, panelMaterial);
    leftPanel.position.x = -0.2;
    satelliteGroup.add(leftPanel);

    const rightPanel = new THREE.Mesh(panelGeometry, panelMaterial);
    rightPanel.position.x = 0.2;
    satelliteGroup.add(rightPanel);

    return satelliteGroup;
};

  const handlePinClick = () => {
    console.log('Pin clicked'); // Debug log
    if (markerRef.current) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        
        // Create and show location window immediately
        const locationWindow = document.createElement('div');
        locationWindow.className = 'locationWindow';
        
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1&namedetails=1`, {
          headers: {
            'Accept-Language': 'en-US'
          }
        })
          .then(response => response.json())
          .then(data => {
            locationWindow.innerHTML = `
              <div class="locationContent">
                <button class="closeButton">&times;</button>
                <h2>Current Location</h2>
                <div class="locationDetails">
                  <p class="cityCountry">${data.address.city || data.address.town || 'Gqeberha'}</p>
                  <p class="countryInfo">${data.address.state || 'Eastern Cape'}, ${data.address.country}</p>
                  <p class="streetAddress">${data.address.road || ''}</p>
                  <p class="coordinates">
                    <span>Latitude: ${lat.toFixed(4)}°</span>
                    <span>Longitude: ${lon.toFixed(4)}°</span>
                  </p>
                  <div class="additionalInfo">
                    <p>Local Time: ${new Date().toLocaleTimeString()}</p>
                    <p>Date: ${new Date().toLocaleDateString()}</p>
                    <p>Suburb: ${data.address.suburb || data.address.neighbourhood || ''}</p>
                    <p>Postal Code: ${data.address.postcode || ''}</p>
                  </div>
                  <button class="viewProfileButton">View Full Profile</button>
                </div>
              </div>
            `;
            
            document.body.appendChild(locationWindow);

            // Add close button functionality
            const closeButton = locationWindow.querySelector('.closeButton');
            closeButton.onclick = () => {
              document.body.removeChild(locationWindow);
            };

            // Add profile button functionality
            const profileButton = locationWindow.querySelector('.viewProfileButton');
            profileButton.onclick = () => {
              navigate('/profile');
            };

            // Store location data
            const locationData = {
              lat,
              lon,
              city: data.address.city || data.address.town || 'Gqeberha',
              country: data.address.country,
              state: data.address.state || 'Eastern Cape',
              street: data.address.road || '',
              suburb: data.address.suburb || data.address.neighbourhood || '',
              postcode: data.address.postcode || ''
            };
            localStorage.setItem('locationData', JSON.stringify(locationData));
          })
          .catch(error => {
            console.error('Error:', error);
            // Show basic window if geocoding fails
            locationWindow.innerHTML = `
              <div class="locationContent">
                <button class="closeButton">&times;</button>
                <h2>Current Location</h2>
                <div class="locationDetails">
                  <p class="coordinates">
                    <span>Latitude: ${lat.toFixed(4)}°</span>
                    <span>Longitude: ${lon.toFixed(4)}°</span>
                  </p>
                  <button class="viewProfileButton">View Full Profile</button>
                </div>
              </div>
            `;
            
            document.body.appendChild(locationWindow);

            const closeButton = locationWindow.querySelector('.closeButton');
            closeButton.onclick = () => {
              document.body.removeChild(locationWindow);
            };
          });
      });
    }
  };

  const addLocationMarker = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        
        // Convert lat/lon to 3D coordinates
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);
        const x = -(GLOBE_RADIUS * Math.sin(phi) * Math.cos(theta));
        const y = GLOBE_RADIUS * Math.cos(phi);
        const z = GLOBE_RADIUS * Math.sin(phi) * Math.sin(theta);

        // Create or update marker
        if (markerRef.current) {
          if (markerRef.current.cleanup) {
            markerRef.current.cleanup(); // Remove event listener
          }
          markerRef.current.parent.remove(markerRef.current);
        }

        // Create marker with larger size
        const markerGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const markerMaterial = new THREE.MeshBasicMaterial({ 
          color: 0xff0000,
          transparent: true,
          opacity: 1
        });
        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        marker.position.set(x, y, z);
        marker.userData.isMarker = true;
        markerRef.current = marker;
        globeRef.current.add(marker);

        // Add a larger glow effect
        const glowGeometry = new THREE.SphereGeometry(0.07, 16, 16);
        const glowMaterial = new THREE.MeshBasicMaterial({
          color: 0xff3333,
          transparent: true,
          opacity: 0.5,
          side: THREE.BackSide
        });
        const glow = new THREE.Mesh(glowGeometry, glowMaterial);
        marker.add(glow);

        // Add immediate click handler to marker
        marker.onClick = () => {
          handlePinClick();
        };

        // Add click detection directly in useEffect
        const handleClick = (event) => {
          const raycaster = new THREE.Raycaster();
          const mouse = new THREE.Vector2();

          mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
          mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

          raycaster.setFromCamera(mouse, cameraRef.current);

          if (markerRef.current) {
            const intersects = raycaster.intersectObject(markerRef.current);
            if (intersects.length > 0) {
              handlePinClick();
            }
          }
        };

        window.addEventListener('click', handleClick);

        // Stop current rotation
        isRotatingRef.current = false;

        // Calculate target rotation to face the marker
        const targetY = Math.atan2(-x, z);
        const targetX = Math.atan2(y, Math.sqrt(x * x + z * z)) + 0.5;

        // Store initial rotations
        const initialY = globeRef.current.rotation.y;
        const initialX = globeRef.current.rotation.x;

        // Animation variables
        let progress = 0;
        const duration = 120;

        // Animate to target rotation
        const spinToMarker = () => {
          progress++;
          
          // Ease the rotation using sine
          const factor = Math.sin((progress / duration) * (Math.PI / 2));
          
          // Calculate new rotations
          const newY = initialY + (targetY - initialY) * factor;
          const newX = initialX + (targetX - initialX) * factor;
          
          // Apply rotations with limits
          globeRef.current.rotation.y = newY;
          globeRef.current.rotation.x = Math.max(Math.min(newX, 1), -1);

          if (progress < duration) {
            requestAnimationFrame(spinToMarker);
          }
        };

        spinToMarker();

        // Update marker position in real-time
        navigator.geolocation.watchPosition((newPosition) => {
          const newLat = newPosition.coords.latitude;
          const newLon = newPosition.coords.longitude;
          
          const newPhi = (90 - newLat) * (Math.PI / 180);
          const newTheta = (newLon + 180) * (Math.PI / 180);
          const newX = -(GLOBE_RADIUS * Math.sin(newPhi) * Math.cos(newTheta));
          const newY = GLOBE_RADIUS * Math.cos(newPhi);
          const newZ = GLOBE_RADIUS * Math.sin(newPhi) * Math.sin(newTheta);
          
          marker.position.set(newX, newY, newZ);
        });
      });
    }
  };

  const createGalaxy = () => {
    const points = [];
    const colors = [];
    const numPoints = 100000;
    
    for (let i = 0; i < numPoints; i++) {
      const radius = Math.random() * 1000 + 400;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) - 1000;
      
      points.push(new THREE.Vector3(x, y, z));

      const colorChoice = Math.random();
      if (colorChoice > 0.999) {
        colors.push(0.8, 0.4, 0.4);
      } else if (colorChoice > 0.997) {
        colors.push(0.4, 0.4, 0.8);
      } else {
        colors.push(0.7, 0.7, 0.8);
      }
    }

    const galaxyGeometry = new THREE.BufferGeometry().setFromPoints(points);
    galaxyGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    
    const galaxyMaterial = new THREE.PointsMaterial({
      size: 1.2,
      transparent: true,
      opacity: 0.5,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });

    return new THREE.Points(galaxyGeometry, galaxyMaterial);
  };

  // Add this function after createGalaxy
  const setupMarkerClickDetection = (marker) => {
    const onClick = (event) => {
      event.preventDefault();
      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      // Calculate mouse position
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      // Update the picking ray with the camera and mouse position
      raycaster.setFromCamera(mouse, cameraRef.current);

      // Calculate objects intersecting the picking ray
      const intersects = raycaster.intersectObjects([marker], true);

      if (intersects.length > 0) {
        console.log('Marker clicked!'); // Debug log
        handlePinClick();
      }
    };

    // Add click listener
    window.addEventListener('click', onClick);

    // Return cleanup function
    return () => window.removeEventListener('click', onClick);
  };

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x000000);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 3;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Create globe with texture
    const geometry = new THREE.SphereGeometry(GLOBE_RADIUS, SEGMENTS, SEGMENTS);
    
    // Load earth texture
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(
      '/earth-hd.jpg',
      (texture) => {
        const material = new THREE.MeshPhongMaterial({
          map: texture,
          shininess: 5,
          specular: new THREE.Color(0x333333)
        });
        const globe = new THREE.Mesh(geometry, material);
        scene.add(globe);
        globeRef.current = globe;
      }
    );

    // Add stars
    const stars = createStars();
    scene.add(stars);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);

    // Add meteors
    const meteors = [];
    const createNewMeteor = () => {
      const meteor = createMeteor();
      meteors.push(meteor);
      scene.add(meteor);
      
      setTimeout(() => {
        scene.remove(meteor);
        meteors.splice(meteors.indexOf(meteor), 1);
      }, 4000);
    };

    // Spawn meteors
    setInterval(() => {
      if (Math.random() < 0.2) {
        createNewMeteor();
      }
    }, 4000);

    // Add satellites
    const satellite = createSatellite();
    satellite.position.set(3, 1, 3);
    satellite.scale.set(0.3, 0.3, 0.3);
    scene.add(satellite);

    const satellite2 = createSatellite();
    satellite2.position.set(-3, 2, -3);
    satellite2.scale.set(0.3, 0.3, 0.3);
    scene.add(satellite2);

    const satellite3 = createSatellite();
    satellite3.position.set(0, 3, 0);
    satellite3.scale.set(0.3, 0.3, 0.3);
    scene.add(satellite3);

    // Add galaxy
    const galaxy = createGalaxy();
    scene.add(galaxy);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      if (isRotatingRef.current && !isDraggingRef.current && globeRef.current) {
        globeRef.current.rotation.y += 0.001;
      }

      // Animate meteors
      meteors.forEach((meteor) => {
        meteor.translateZ(-0.05);
        
        if (meteor.children[1]) {
          const trail = meteor.children[1];
          trail.material.opacity *= 0.98;
          
          const positions = trail.geometry.attributes.position.array;
          for (let j = 0; j < positions.length; j += 3) {
            const turbulence = Math.pow(j / positions.length, 2) * 0.01;
            positions[j + 1] += (Math.random() - 0.5) * turbulence;
            positions[j + 2] += (Math.random() - 0.5) * turbulence;
          }
          trail.geometry.attributes.position.needsUpdate = true;
        }
        
        if (meteor.children[0]) {
          const meteorHead = meteor.children[0];
          meteorHead.material.emissiveIntensity = 1.2 + Math.sin(Date.now() * 0.01) * 0.2;
          
          const distanceToCenter = meteor.position.length();
          if (distanceToCenter < 2) {
            const fadeOut = Math.max(0, meteorHead.material.opacity - 0.02);
            meteorHead.material.opacity = fadeOut;
            meteorHead.scale.setScalar(1 + (1 - fadeOut) * 0.2);
          }
        }
      });

      // Animate satellites
      if (satellite) {
        const time = Date.now() * 0.0001;
        const radius = 4;
        const height = 1.5;
        
        satellite.position.x = Math.cos(time * 0.5) * radius;
        satellite.position.z = Math.sin(time * 0.5) * radius;
        satellite.position.y = Math.sin(time * 0.3) * height;
        
        const tangentAngle = Math.atan2(
          -Math.sin(time * 0.5),
          -Math.cos(time * 0.5)
        );
        satellite.rotation.y = tangentAngle;
      }

      if (satellite2) {
        const time = Date.now() * 0.0001;
        const radius = 3;
        const height = 1;
        
        satellite2.position.x = Math.cos(time * 0.3) * radius;
        satellite2.position.z = Math.sin(time * 0.3) * radius;
        satellite2.position.y = Math.cos(time * 0.5) * height;
        
        const tangentAngle = Math.atan2(
          -Math.sin(time * 0.3),
          -Math.cos(time * 0.3)
        );
        satellite2.rotation.y = tangentAngle;
      }

      if (satellite3) {
        const time = Date.now() * 0.0001;
        const radius = 2.5;
        
        satellite3.position.x = Math.cos(time * 0.4) * radius;
        satellite3.position.y = Math.sin(time * 0.4) * radius * 1.5;
        satellite3.position.z = Math.sin(time * 0.4) * radius * 0.5;
        
        const tangentAngle = Math.atan2(
          -Math.sin(time * 0.4),
          -Math.cos(time * 0.4)
        );
        satellite3.rotation.y = tangentAngle;
        satellite3.rotation.x = Math.PI / 4;
      }

      // Animate galaxy
      if (galaxy) {
        const time = Date.now() * 0.0001;
        galaxy.rotation.z += 0.0001;
        galaxy.rotation.x = Math.sin(time) * 0.1;
        galaxy.material.opacity = 0.6 + Math.sin(time * 2) * 0.1;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Event handlers
    const handleMouseDown = () => {
      isDraggingRef.current = true;
      isRotatingRef.current = false;
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleMouseMove = (event) => {
      if (isDraggingRef.current && globeRef.current) {
        globeRef.current.rotation.y += event.movementX * 0.005;
        const newRotationX = globeRef.current.rotation.x + (event.movementY * 0.005);
        globeRef.current.rotation.x = Math.max(Math.min(newRotationX, 1), -1);
      }
    };

    const handleDoubleClick = () => {
      if (!isDraggingRef.current) {
        isRotatingRef.current = !isRotatingRef.current;
      }
    };

    // Add event listeners
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('dblclick', handleDoubleClick);

    // Add global click handler for marker
    const handleGlobalClick = (event) => {
      if (!markerRef.current) return;

      const raycaster = new THREE.Raycaster();
      const mouse = new THREE.Vector2();

      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObject(markerRef.current, true);
      if (intersects.length > 0) {
        // Store basic location data
        const locationData = {
          lat: intersects[0].object.position.y,
          lon: intersects[0].object.position.x,
          city: 'Gqeberha',
          country: 'South Africa',
          state: 'Eastern Cape'
        };
        localStorage.setItem('locationData', JSON.stringify(locationData));
        
        // Navigate directly to profile page
        navigate('/profile');
      }
    };

    window.addEventListener('click', handleGlobalClick);

    // Cleanup
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('dblclick', handleDoubleClick);
      window.removeEventListener('click', handleGlobalClick);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [navigate]);

  return (
    <div className="App">
      <div ref={containerRef} className="container">
        <button className="hereButton" onClick={addLocationMarker}>
          I'm Here
        </button>
      </div>
    </div>
  );
}

export default Globe; 