"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shuffle, RotateCcw, CheckCircle, XCircle } from "lucide-react"

// First 20 elements data
const elements = [
  { symbol: "H", name: "Hidrógeno", atomicNumber: 1, electrons: 1 },
  { symbol: "He", name: "Helio", atomicNumber: 2, electrons: 2 },
  { symbol: "Li", name: "Litio", atomicNumber: 3, electrons: 3 },
  { symbol: "Be", name: "Berilio", atomicNumber: 4, electrons: 4 },
  { symbol: "B", name: "Boro", atomicNumber: 5, electrons: 5 },
  { symbol: "C", name: "Carbono", atomicNumber: 6, electrons: 6 },
  { symbol: "N", name: "Nitrógeno", atomicNumber: 7, electrons: 7 },
  { symbol: "O", name: "Oxígeno", atomicNumber: 8, electrons: 8 },
  { symbol: "F", name: "Flúor", atomicNumber: 9, electrons: 9 },
  { symbol: "Ne", name: "Neón", atomicNumber: 10, electrons: 10 },
  { symbol: "Na", name: "Sodio", atomicNumber: 11, electrons: 11 },
  { symbol: "Mg", name: "Magnesio", atomicNumber: 12, electrons: 12 },
  { symbol: "Al", name: "Aluminio", atomicNumber: 13, electrons: 13 },
  { symbol: "Si", name: "Silicio", atomicNumber: 14, electrons: 14 },
  { symbol: "P", name: "Fósforo", atomicNumber: 15, electrons: 15 },
  { symbol: "S", name: "Azufre", atomicNumber: 16, electrons: 16 },
  { symbol: "Cl", name: "Cloro", atomicNumber: 17, electrons: 17 },
  { symbol: "Ar", name: "Argón", atomicNumber: 18, electrons: 18 },
  { symbol: "K", name: "Potasio", atomicNumber: 19, electrons: 19 },
  { symbol: "Ca", name: "Calcio", atomicNumber: 20, electrons: 20 },
]

// Electron configuration following 2-8-8-2 rule
const getElectronConfiguration = (electrons: number) => {
  const config = [0, 0, 0, 0] // K, L, M, N shells
  let remaining = electrons

  // Fill K shell (max 2)
  config[0] = Math.min(remaining, 2)
  remaining -= config[0]

  // Fill L shell (max 8)
  if (remaining > 0) {
    config[1] = Math.min(remaining, 8)
    remaining -= config[1]
  }

  // Fill M shell (max 8)
  if (remaining > 0) {
    config[2] = Math.min(remaining, 8)
    remaining -= config[2]
  }

  // Fill N shell (max 2)
  if (remaining > 0) {
    config[3] = Math.min(remaining, 2)
  }

  return config
}

export default function AtomicSimulator() {
  const [currentElement, setCurrentElement] = useState(elements[0])
  const [userConfiguration, setUserConfiguration] = useState([0, 0, 0, 0])
  const [isAutoMode, setIsAutoMode] = useState(true)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const correctConfiguration = getElectronConfiguration(currentElement.electrons)

  const selectRandomElement = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * elements.length)
    setCurrentElement(elements[randomIndex])
    setUserConfiguration([0, 0, 0, 0])
    setFeedback(null)
    setIsCorrect(null)
  }, [])

  const resetConfiguration = () => {
    setUserConfiguration([0, 0, 0, 0])
    setFeedback(null)
    setIsCorrect(null)
  }

  const addElectronToShell = (shellIndex: number) => {
    if (isAutoMode) return

    const maxElectrons = [2, 8, 8, 2]
    const newConfig = [...userConfiguration]

    if (newConfig[shellIndex] < maxElectrons[shellIndex]) {
      newConfig[shellIndex]++
      setUserConfiguration(newConfig)

      // Check if configuration is complete and correct
      const totalElectrons = newConfig.reduce((sum, count) => sum + count, 0)
      if (totalElectrons === currentElement.electrons) {
        const isConfigCorrect = newConfig.every((count, index) => count === correctConfiguration[index])
        setIsCorrect(isConfigCorrect)
        setFeedback(
          isConfigCorrect
            ? `¡Correcto! Has completado la configuración electrónica de ${currentElement.name}`
            : "Inténtalo de nuevo",
        )
      }
    }
  }

  // Auto-fill configuration when in auto mode
  useEffect(() => {
    if (isAutoMode) {
      setUserConfiguration(correctConfiguration)
      setFeedback(`Configuración automática de ${currentElement.name}`)
      setIsCorrect(true)
    } else {
      resetConfiguration()
    }
  }, [currentElement, isAutoMode, correctConfiguration])

  const renderElectrons = (shellIndex: number, electronCount: number) => {
    const electrons = []
    const radius = 60 + shellIndex * 40

    for (let i = 0; i < electronCount; i++) {
      const angle = (i * 360) / Math.max(electronCount, 1)
      const x = Math.cos((angle * Math.PI) / 180) * radius
      const y = Math.sin((angle * Math.PI) / 180) * radius

      electrons.push(
        <div
          key={`${shellIndex}-${i}`}
          className="absolute w-3 h-3 bg-blue-500 rounded-full electron-animation"
          style={{
            left: `calc(50% + ${x}px - 6px)`,
            top: `calc(50% + ${y}px - 6px)`,
            backgroundColor: "var(--color-electron)",
          }}
        />,
      )
    }

    return electrons
  }

  const getShellColor = (shellIndex: number) => {
    const colors = ["var(--color-orbit-1)", "var(--color-orbit-2)", "var(--color-orbit-3)", "var(--color-orbit-4)"]
    return colors[shellIndex]
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Controles</span>
            <div className="flex gap-2">
              <Button onClick={selectRandomElement} variant="outline" size="sm">
                <Shuffle className="w-4 h-4 mr-2" />
                Nuevo Elemento
              </Button>
              <Button onClick={resetConfiguration} variant="outline" size="sm">
                <RotateCcw className="w-4 h-4 mr-2" />
                Reiniciar
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="autoMode"
                checked={isAutoMode}
                onChange={(e) => setIsAutoMode(e.target.checked)}
                className="rounded"
              />
              <label htmlFor="autoMode" className="text-sm">
                Modo automático
              </label>
            </div>
            {!isAutoMode && (
              <p className="text-sm text-muted-foreground">
                Haz clic en las órbitas para colocar electrones manualmente
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Atomic Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>Átomo de {currentElement.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-96 bg-card rounded-lg overflow-hidden">
              {/* Electron Shells */}
              {[0, 1, 2, 3].map((shellIndex) => {
                const radius = 60 + shellIndex * 40
                const shouldShow =
                  shellIndex === 0 || correctConfiguration[shellIndex] > 0 || userConfiguration[shellIndex] > 0

                return shouldShow ? (
                  <div
                    key={shellIndex}
                    className={`absolute border-2 rounded-full orbit-animation cursor-pointer transition-all hover:border-opacity-80 ${
                      !isAutoMode ? "hover:bg-opacity-10 hover:bg-primary" : ""
                    }`}
                    style={{
                      width: `${radius * 2}px`,
                      height: `${radius * 2}px`,
                      left: `calc(50% - ${radius}px)`,
                      top: `calc(50% - ${radius}px)`,
                      borderColor: getShellColor(shellIndex),
                      animationDuration: `${10 + shellIndex * 2}s`,
                    }}
                    onClick={() => addElectronToShell(shellIndex)}
                  />
                ) : null
              })}

              {/* Electrons */}
              {userConfiguration.map((count, shellIndex) => renderElectrons(shellIndex, count))}

              {/* Nucleus */}
              <div
                className="absolute w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{
                  left: "calc(50% - 16px)",
                  top: "calc(50% - 16px)",
                  backgroundColor: "var(--color-nucleus)",
                }}
              >
                {currentElement.atomicNumber}
              </div>

              {/* Shell Labels */}
              {[0, 1, 2, 3].map((shellIndex) => {
                const radius = 60 + shellIndex * 40
                const shouldShow =
                  shellIndex === 0 || correctConfiguration[shellIndex] > 0 || userConfiguration[shellIndex] > 0
                const labels = ["K", "L", "M", "N"]

                return shouldShow ? (
                  <div
                    key={`label-${shellIndex}`}
                    className="absolute text-xs font-semibold"
                    style={{
                      left: `calc(50% + ${radius}px + 8px)`,
                      top: `calc(50% - 8px)`,
                      color: getShellColor(shellIndex),
                    }}
                  >
                    {labels[shellIndex]}
                  </div>
                ) : null
              })}
            </div>
          </CardContent>
        </Card>

        {/* Element Information */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información del Elemento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">{currentElement.symbol}</div>
                <h3 className="text-2xl font-semibold">{currentElement.name}</h3>
                <p className="text-muted-foreground">Número atómico: {currentElement.atomicNumber}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold">Electrones totales:</span>
                  <br />
                  {currentElement.electrons}
                </div>
                <div>
                  <span className="font-semibold">Configuración:</span>
                  <br />
                  {correctConfiguration
                    .map((count, index) => (count > 0 ? `${["K", "L", "M", "N"][index]}${count} ` : ""))
                    .join("")}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Electron Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>Configuración Electrónica</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {["K", "L", "M", "N"].map((shell, index) => {
                  const maxElectrons = [2, 8, 8, 2][index]
                  const currentCount = userConfiguration[index]
                  const correctCount = correctConfiguration[index]

                  if (correctCount === 0 && currentCount === 0) return null

                  return (
                    <div key={shell} className="flex items-center justify-between">
                      <span className="font-semibold">{shell} Shell:</span>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={currentCount === correctCount ? "default" : "destructive"}
                          style={{ backgroundColor: getShellColor(index) }}
                        >
                          {currentCount}/{maxElectrons}
                        </Badge>
                        {!isAutoMode && currentCount === correctCount && (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        {!isAutoMode && currentCount !== correctCount && currentCount > 0 && (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          {feedback && (
            <Card className={isCorrect ? "border-green-500" : "border-red-500"}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                  <p className={isCorrect ? "text-green-700" : "text-red-700"}>{feedback}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
