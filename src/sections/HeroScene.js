import gsap from 'gsap'
import * as THREE from 'three'

export function mountHeroScene(canvas, ringElement) {
  const visual = canvas.parentElement
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const ring = gsap.to(ringElement, {
    rotate: 360, duration: 30, repeat: -1, ease: 'linear', paused: true
  })

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  } catch {
    return () => ring.kill()
  }

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100)
  const geometry = new THREE.IcosahedronGeometry(2, 2)
  const material = new THREE.MeshBasicMaterial({
    color: 0x90e1a1, wireframe: true, transparent: true, opacity: 0.76
  })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.rotation.set(0.2, 0.3, 0)
  scene.add(mesh)
  camera.position.z = 5.2
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7))
  let raf = 0
  let targetX = 0
  let targetY = 0
  let visible = false

  function render() {
    camera.lookAt(0, 0, 0)
    renderer.render(scene, camera)
  }

  function animate() {
    mesh.rotation.x += 0.002 + targetY * 0.002
    mesh.rotation.y += 0.003 + targetX * 0.002
    camera.position.x += (targetX * 0.4 - camera.position.x) * 0.05
    camera.position.y += (-targetY * 0.3 - camera.position.y) * 0.05
    render()
    raf = requestAnimationFrame(animate)
  }

  function syncMotion() {
    cancelAnimationFrame(raf)
    ring.paused(!visible || motion.matches)
    if (visible && !motion.matches) animate()
    else if (visible) render()
  }

  const resize = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = visual
    if (!clientHeight || !clientWidth) return
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(clientWidth, clientHeight, false)
    render()
  })

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncMotion()
  })

  function pointer(event) {
    if (!visible || motion.matches) return
    targetX = 2 * event.clientX / innerWidth - 1
    targetY = 2 * event.clientY / innerHeight - 1
  }

  visual.classList.add('has-webgl')
  resize.observe(visual)
  intersection.observe(visual)
  motion.addEventListener('change', syncMotion)
  window.addEventListener('pointermove', pointer, { passive: true })

  return () => {
    ring.kill()
    cancelAnimationFrame(raf)
    resize.disconnect()
    intersection.disconnect()
    motion.removeEventListener('change', syncMotion)
    window.removeEventListener('pointermove', pointer)
    visual.classList.remove('has-webgl')
    geometry.dispose()
    material.dispose()
    renderer.dispose()
  }
}
