import AtomicSimulator from "@/components/atomic-simulator"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Simulador Atómico Interactivo</h1>
          <p className="text-lg text-muted-foreground">
            Aprende la configuración electrónica de los primeros 20 elementos
          </p>
        </div>
        <AtomicSimulator />
      </div>
    </main>
  )
}
