import { Canvas } from '@react-three/fiber'

export function GameCanvas() {
  return (
    <main className="h-dvh">
      <Canvas frameloop="demand" />
    </main>
  )
}
