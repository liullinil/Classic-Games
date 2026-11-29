// Портреты-фотокарточки: каждая кукла снимается крупно в маленьком ателье — та же «печать»
// тонированной фотографии, что и у сцен. Получаются картинки для медальона говорящего.

import * as THREE from 'three'
import { Diorama, type Scene3D, type View3D } from './diorama'
import { doll, prepareLooks } from './doll'
import type { DollLook } from './doll-parts'

/** Снять портреты; результат — адреса картинок (data URL) по номерам говорящих. */
export async function renderFaces(looks: Record<string, DollLook>, size = 256): Promise<Record<string, string>> {
  const ids = Object.keys(looks)
  if (!ids.length) return {}
  await prepareLooks(Object.values(looks))
  const host = document.createElement('div')
  host.style.cssText = `position:fixed;left:-${size * 4}px;top:0;width:${size}px;height:${size}px;pointer-events:none`
  document.body.append(host)
  const dio = new Diorama(host)
  try {
    const step = 1.4
    const views: Record<string, View3D> = {}
    ids.forEach((id, i) => {
      const L = looks[id]
      const s = L.h / 1.75
      // лицо и головной убор целиком, чуть сверху
      views[id] = { at: [i * step, L.h - 0.1 * s, 0.03], w: 0.4 * s, h: 0.4 * s, pitch: 4, yaw: 14 }
    })
    const scene: Scene3D = {
      id: 'faces',
      title: 'Ателье',
      fov: 14,
      shadow: { center: [(ids.length - 1) * step * 0.5, 1.4, 0], size: ids.length * step },
      defaultTime: 'studio',
      times: {
        studio: {
          sky: ['#bdb39b', '#cfc5ab', '#ddd2b8'],
          sun: { dir: [0.55, 0.65, 0.75], color: '#fff2d8', power: 3.2 },
          hemi: { sky: '#e4e2da', ground: '#6f6150', power: 1.2 },
          fog: { color: '#cfc5ab', density: 0.001 },
          exposure: 1.18,
          sat: 0.42,
          vignette: 0.55,
        },
      },
      build(k) {
        // задник ателье, чуть светлее за головой
        k.plane(ids.length * step + 4, 4, k.mat('#cbbf9f', { rough: 1 }), (ids.length - 1) * step * 0.5, 1.6, -1.2, { receive: true })
        const box = new THREE.Box3()
        const c = new THREE.Vector3()
        const size = new THREE.Vector3()
        ids.forEach((id, i) => {
          const d = doll(k, looks[id], i * step, 0, { head: [8, 2, 0] })
          d.life = 0
          d.gaze(-10, 2, 0.01)
          // кадр — по самой голове с убором, волосами и бородой: у кукол разного роста и сложения
          // (и у кеглей, и у мягких) она на разной высоте
          d.root.updateMatrixWorld(true)
          box.setFromObject(d.head)
          if (box.isEmpty()) return
          box.getCenter(c)
          box.getSize(size)
          const w = Math.max(size.y * 1.5, size.x * 1.7)
          views[id] = { at: [c.x, c.y - size.y * 0.05, c.z], w, h: w, pitch: 4, yaw: 14 }
        })
      },
      views,
      hotspots: {},
    }
    const frame = () => new Promise<void>((res) => requestAnimationFrame(() => res()))
    dio.hold(true)
    dio.load(scene)
    dio.setTime('studio', true)
    dio.setView(ids[0], true)
    // шейдеры — порциями, снимки — по одному за кадр: игра в это время не замирает
    await frame()
    await dio.warm(() => undefined)
    const out: Record<string, string> = {}
    for (const id of ids) {
      await frame()
      dio.setView(id, true)
      dio.renderNow()
      out[id] = dio.canvas.toDataURL('image/jpeg', 0.86)
    }
    return out
  } finally {
    dio.dispose()
    host.remove()
  }
}
