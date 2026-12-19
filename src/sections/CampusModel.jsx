import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { buildings, campusLandmarks, campusPaths } from '../data/campus'

const highlighted = new Set(['guk-a', 'guk-b', 'guk-v'])
const worldX = x => x - 765
const worldZ = y => y - 618

export default function CampusModel({ selected, onSelect, rotation, zoom, onUnavailable }) {
  const canvas = useRef(null)
  const markers = useRef([])
  const sceneControls = useRef(null)
  const callbacks = useRef({ onSelect, onUnavailable })
  callbacks.current = { onSelect, onUnavailable }
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true })
    } catch {
      callbacks.current.onUnavailable()
      return
    }

    const element = canvas.current
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.65))
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-800, 800, 570, -570, 1, 6000)
    scene.add(new THREE.HemisphereLight(0xe6fff0, 0x50615e, 2))
    const sun = new THREE.DirectionalLight(0xfff9de, 2)
    sun.position.set(-600, 1000, -400)
    scene.add(sun)

    const roof = new THREE.MeshLambertMaterial({ color: 0x7e9796 })
    const side = new THREE.MeshLambertMaterial({ color: 0x486363 })
    const gukRoof = new THREE.MeshLambertMaterial({ color: 0x55ae81 })
    const gukSide = new THREE.MeshLambertMaterial({ color: 0x276950 })
    const selectedRoof = new THREE.MeshLambertMaterial({ color: 0xd5fb9b })
    const selectedSide = new THREE.MeshLambertMaterial({ color: 0x588c5c })
    const outline = new THREE.LineBasicMaterial({ color: 0xd6eee1, transparent: true, opacity: 0.28 })

    const meshes = buildings.map(building => {
      const shape = new THREE.Shape()
      building.points.forEach(([x, y], index) => {
        if (index === 0) shape.moveTo(worldX(x), -worldZ(y))
        else shape.lineTo(worldX(x), -worldZ(y))
      })
      const geometry = new THREE.ExtrudeGeometry(shape, { depth: building.height, bevelEnabled: false })
      geometry.rotateX(-Math.PI / 2)
      const mesh = new THREE.Mesh(geometry, highlighted.has(building.id) ? [gukRoof, gukSide] : [roof, side])
      mesh.userData.id = building.id
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), outline))
      scene.add(mesh)
      return mesh
    })

    const grid = new THREE.GridHelper(2300, 46, 0x4d6967, 0x4d6967)
    grid.material.transparent = true
    grid.material.opacity = 0.3
    grid.position.y = -1
    scene.add(grid)

    campusPaths.forEach(path => {
      const material = new THREE.MeshBasicMaterial({ color: path.color })
      path.points.slice(1).forEach(([endX, endY], index) => {
        const [startX, startY] = path.points[index]
        const dx = endX - startX
        const dz = endY - startY
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(dx, dz) + 4, 0.4, path.width), material)
        mesh.position.set(worldX((startX + endX) / 2), 0, worldZ((startY + endY) / 2))
        mesh.rotation.y = -Math.atan2(dz, dx)
        scene.add(mesh)
      })
    })

    const labels = [...campusLandmarks, ['ГУК', 756, 679]]
    const pointer = new THREE.Vector2()
    const ray = new THREE.Raycaster()
    const projected = new THREE.Vector3()
    let angle = 0.13
    let scale = 1
    let start = null

    function render() {
      const width = element.clientWidth
      const height = element.clientHeight
      if (!width || !height) return
      const aspect = width / height
      const halfWidth = 805 / scale
      const halfHeight = Math.max(590 / scale, halfWidth / aspect)
      camera.left = -halfHeight * aspect
      camera.right = halfHeight * aspect
      camera.top = halfHeight
      camera.bottom = -halfHeight
      camera.position.set(Math.sin(angle) * 1450, 1600, Math.cos(angle) * 1450)
      camera.lookAt(0, 0, 90)
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
      labels.forEach(([, x, y], index) => {
        const label = markers.current[index]
        if (!label) return
        projected.set(worldX(x), index === labels.length - 1 ? 72 : 5, worldZ(y)).project(camera)
        label.style.left = ((projected.x + 1) * 50) + '%'
        label.style.top = ((1 - projected.y) * 50) + '%'
        label.hidden = Math.abs(projected.x) > 0.94 || Math.abs(projected.y) > 0.92
      })
    }

    function resize() {
      renderer.setSize(element.clientWidth, element.clientHeight, false)
      render()
    }

    function pointerDown(event) {
      if (event.button !== 0) return
      start = { x: event.clientX, y: event.clientY, angle, moved: false }
    }
    function pointerMove(event) {
      if (!start) return
      const dx = event.clientX - start.x
      if (!start.moved && (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - start.y))) return
      start.moved = true
      element.setPointerCapture(event.pointerId)
      angle = start.angle - dx * 0.009
      render()
    }
    function pointerUp(event) {
      if (!start) return
      const clicked = !start.moved && Math.abs(event.clientY - start.y) < 8
      start = null
      if (!clicked) return
      const bounds = element.getBoundingClientRect()
      pointer.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height)
      ray.setFromCamera(pointer, camera)
      const hit = ray.intersectObjects(meshes, false)[0]
      if (hit) callbacks.current.onSelect(hit.object.userData.id)
    }
    function cancelPointer() { start = null }

    sceneControls.current = {
      rotate(delta) { angle += delta; render() },
      zoom(value) { scale = value; render() },
      select(id) {
        meshes.forEach(mesh => {
          mesh.material = mesh.userData.id === id
            ? [selectedRoof, selectedSide]
            : highlighted.has(mesh.userData.id) ? [gukRoof, gukSide] : [roof, side]
        })
        render()
      }
    }

    const observer = new ResizeObserver(resize)
    observer.observe(element)
    element.addEventListener('pointerdown', pointerDown)
    element.addEventListener('pointermove', pointerMove)
    element.addEventListener('pointerup', pointerUp)
    element.addEventListener('pointercancel', cancelPointer)
    setReady(true)
    resize()

    return () => {
      sceneControls.current = null
      observer.disconnect()
      element.removeEventListener('pointerdown', pointerDown)
      element.removeEventListener('pointermove', pointerMove)
      element.removeEventListener('pointerup', pointerUp)
      element.removeEventListener('pointercancel', cancelPointer)
      const materials = new Set([roof, side, gukRoof, gukSide, selectedRoof, selectedSide, outline])
      scene.traverse(object => {
        object.geometry?.dispose()
        if (object.material && !Array.isArray(object.material)) materials.add(object.material)
      })
      materials.forEach(material => material.dispose())
      renderer.dispose()
    }
  }, [])

  useEffect(() => { sceneControls.current?.select(selected) }, [selected])
  useEffect(() => { sceneControls.current?.zoom(zoom) }, [zoom])
  useEffect(() => {
    if (rotation) sceneControls.current?.rotate(rotation.delta)
  }, [rotation])

  return (
    <div className="model-frame">
      <canvas ref={canvas} aria-label="Трёхмерная схема кампуса МАИ" role="img" />
      <div className={ready ? 'model-labels' : 'model-labels is-loading'} aria-hidden="true">
        {[...campusLandmarks.map(([name]) => name), 'ГУК'].map((name, index) => (
          <span key={name} className={name === 'ГУК' ? 'model-label model-label-main' : 'model-label'} ref={el => { markers.current[index] = el }}>{name}</span>
        ))}
      </div>
    </div>
  )
}
