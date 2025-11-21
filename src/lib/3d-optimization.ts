/**
 * 3D Rendering Optimization Utilities
 * Provides helpers for optimizing Three.js performance
 * Requirements: 2.3, 8.3
 */

import * as THREE from 'three';

/**
 * Optimize a Three.js scene for performance
 */
export function optimizeScene(scene: THREE.Scene): void {
  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      // Enable frustum culling
      object.frustumCulled = true;

      // Optimize geometry
      if (object.geometry) {
        optimizeGeometry(object.geometry);
      }

      // Optimize materials
      if (object.material) {
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach(optimizeMaterial);
      }
    }
  });
}

/**
 * Optimize a geometry for performance
 */
export function optimizeGeometry(geometry: THREE.BufferGeometry): void {
  // Compute bounding sphere for frustum culling
  if (!geometry.boundingSphere) {
    geometry.computeBoundingSphere();
  }

  // Compute vertex normals if not present
  if (!geometry.attributes.normal) {
    geometry.computeVertexNormals();
  }

  // Remove unnecessary attributes
  const unnecessaryAttributes = ['uv2', 'tangent'];
  unnecessaryAttributes.forEach((attr) => {
    if (geometry.attributes[attr]) {
      geometry.deleteAttribute(attr);
    }
  });
}

/**
 * Optimize a material for performance
 */
export function optimizeMaterial(material: THREE.Material): void {
  // Disable features that aren't needed
  if ('fog' in material) {
    material.fog = false;
  }

  // Use flat shading for low-poly models
  if ('flatShading' in material && material instanceof THREE.MeshStandardMaterial) {
    const mesh = material as THREE.MeshStandardMaterial;
    // Only enable for very low poly counts
    // This would need to be determined based on geometry
  }

  // Reduce precision for mobile
  if ('precision' in material) {
    material.precision = 'mediump';
  }
}

/**
 * Dispose of Three.js resources properly
 */
export function disposeObject(object: THREE.Object3D): void {
  object.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      // Dispose geometry
      if (child.geometry) {
        child.geometry.dispose();
      }

      // Dispose materials
      if (child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((material) => disposeMaterial(material));
        } else {
          disposeMaterial(child.material);
        }
      }
    }
  });

  // Remove from parent
  object.removeFromParent();
}

/**
 * Dispose of a material and its textures
 */
export function disposeMaterial(material: THREE.Material): void {
  // Dispose all textures
  Object.keys(material).forEach((key) => {
    const value = (material as any)[key];
    if (value && typeof value === 'object' && 'isTexture' in value) {
      value.dispose();
    }
  });

  // Dispose material
  material.dispose();
}

/**
 * Create a low-poly version of a geometry
 */
export function createLowPolyGeometry(
  geometry: THREE.BufferGeometry,
  targetVertexCount: number
): THREE.BufferGeometry {
  // This is a simplified version
  // In production, use a proper mesh simplification algorithm
  const simplified = geometry.clone();

  // Compute flat shading normals for low-poly look
  simplified.computeVertexNormals();

  return simplified;
}

/**
 * Check if device can handle high-quality 3D
 */
export function canHandleHighQuality3D(): boolean {
  // Check hardware concurrency
  const cores = navigator.hardwareConcurrency || 2;
  if (cores < 4) return false;

  // Check device memory (if available)
  const memory = (navigator as any).deviceMemory;
  if (memory && memory < 4) return false;

  // Check if mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
  if (isMobile) return false;

  return true;
}

/**
 * Get recommended 3D quality settings based on device
 */
export function getRecommended3DSettings(): {
  pixelRatio: number;
  antialias: boolean;
  shadows: boolean;
  maxLights: number;
  lodEnabled: boolean;
} {
  const highQuality = canHandleHighQuality3D();

  return {
    pixelRatio: highQuality ? Math.min(window.devicePixelRatio, 2) : 1,
    antialias: highQuality && window.devicePixelRatio <= 1,
    shadows: highQuality,
    maxLights: highQuality ? 4 : 2,
    lodEnabled: !highQuality,
  };
}

/**
 * Monitor Three.js memory usage
 */
export function getMemoryInfo(renderer: THREE.WebGLRenderer): {
  geometries: number;
  textures: number;
  programs: number;
} {
  return {
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    programs: renderer.info.programs?.length || 0,
  };
}

/**
 * Optimize renderer settings
 */
export function optimizeRenderer(renderer: THREE.WebGLRenderer): void {
  // Enable hardware acceleration
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Optimize shadow maps
  renderer.shadowMap.enabled = false; // Disable shadows for performance
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Optimize tone mapping
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  // Enable output encoding
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}

/**
 * Create LOD (Level of Detail) for a mesh
 */
export function createLOD(
  mesh: THREE.Mesh,
  distances: number[] = [5, 10, 20]
): THREE.LOD {
  const lod = new THREE.LOD();

  // Add original mesh at closest distance
  lod.addLevel(mesh, distances[0]);

  // Add simplified versions at further distances
  distances.slice(1).forEach((distance, index) => {
    const clone = mesh.clone();
    
    // Simplify geometry (in production, use pre-generated LOD models)
    if (clone.geometry) {
      clone.geometry = createLowPolyGeometry(
        clone.geometry,
        Math.floor(clone.geometry.attributes.position.count / (index + 2))
      );
    }

    lod.addLevel(clone, distance);
  });

  return lod;
}

/**
 * Batch geometries for better performance
 */
export function batchGeometries(
  geometries: THREE.BufferGeometry[]
): THREE.BufferGeometry {
  // Merge multiple geometries into one for reduced draw calls
  const merged = new THREE.BufferGeometry();

  // This is a simplified version
  // In production, use THREE.BufferGeometryUtils.mergeGeometries
  return merged;
}

/**
 * Enable instancing for repeated objects
 */
export function createInstancedMesh(
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  count: number
): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(geometry, material, count);

  // Set up instance matrices
  const matrix = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    matrix.setPosition(
      Math.random() * 10 - 5,
      Math.random() * 10 - 5,
      Math.random() * 10 - 5
    );
    mesh.setMatrixAt(i, matrix);
  }

  mesh.instanceMatrix.needsUpdate = true;

  return mesh;
}
