"use client"

import { useState, useEffect } from "react"
import { Heart, Camera, Mail } from "lucide-react"

export default function RomanticWebsite() {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  // Calculate time since relationship started (pedido de namoro)
  const relationshipStart = new Date("2025-04-23T00:00:00")

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date()
      const diff = now.getTime() - relationshipStart.getTime()

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeElapsed({ days, hours, minutes, seconds })
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [])

  const [currentSection, setCurrentSection] = useState("home")
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  const timelineEvents = [
    {
      date: " 28 de fevereiro de 2025.",
      title: "Primeiro Encontro de Jovens",
      description: "Nosso primeiro encontro de jovens, passamos bastante tempos juntos, e nos conhecemos melhor.",
      image: "/primeiroencontrojovens.jpg",
    },
    {
      date: "12 de junho de 2025",
      title: "Primeiro Dia dos Namorados",
      description: "Primeiro dia dos namorados, melhor jantar com a melhor pessoa, nosso prato demorou 3 horas pra chegar mas n importou por que estava com a pessoa que eu amo.",
      image: "/primeirodianamorados.jpg",
    },
    {
      date: " 8 de março de 2025",
      title: "Prmeiro buquê",
      description: "DNo dia em que te entreguei meu primeiro buquê de flores, não dei apenas pétalas… entreguei um pedaço do meu coração. Ansioso para te impressionar no dia das mulheres comprei o primeiro buque ",
      image: "/primeirobuque.jpg",
    },
    {
      date: "25 de Dezembro, 2025",
      title: "Primeiro Natal Juntos",
      description: "Ansioso para passar com vc e com nossa família toda reunida, onde todas as brigas, mal entendimento tera passado e vamos ver como valeu a pena",
      image: "/primeirobuque.jpg",
    },
  ]

  const galleryPhotos = [
    "/principal.jpg",
    "/primeiroencontrojovens.jpg",
    "/primeirodianamorados.jpg",
    "/primeirobuque.jpg",
    "/passeionoparque.jpg",
    "/diadaalianca.jpg",
    "/foto-galeria.jpg",
    "/foto-galeria1.jpg",
    "/foto-galeria2.jpg",
  ]

  const loveLetters = [
    {
      title: "Para o Amor da Minha Vida",
      content:
        "Cada dia ao seu lado é uma nova página em nossa história de amor. Você trouxe cores para minha vida que eu nem sabia que existiam...",
    },
    {
      title: "Minha Pessoa Favorita",
      content:
        "Em um mundo cheio de pessoas, você é minha pessoa favorita. Seu sorriso ilumina meus dias mais escuros e seu amor me faz sentir completo...",
    },
  ]

  const futurePlans = [
    { icon: "🏠", text: "Nossa primeira casa juntos" },
    { icon: "✈️", text: "Viajar pelo mundo" },
    { icon: "💍", text: "Nosso casamento dos sonhos" },
    { icon: "👶", text: "Formar nossa família" },
    { icon: "🌟", text: "Envelhecer juntos" },
  ]

  return (
    <div className="romantic-website">
      {/* Floating Hearts Animation */}
      <div className="floating-hearts">
        {[...Array(6)].map((_, i) => (
          <Heart key={i} className={`floating-heart heart-${i + 1}`} />
        ))}
      </div>

      {/* Navigation */}
      <nav className="navigation">
        <div className="nav-container">
          <h1 className="nav-logo">Nossa História ❤️</h1>
          <div className="nav-links">
            <button onClick={() => setCurrentSection("home")} className={currentSection === "home" ? "active" : ""}>
              Início
            </button>
            <button
              onClick={() => setCurrentSection("timeline")}
              className={currentSection === "timeline" ? "active" : ""}
            >
              Nossa História
            </button>
            <button
              onClick={() => setCurrentSection("gallery")}
              className={currentSection === "gallery" ? "active" : ""}
            >
              Galeria
            </button>
            <button
              onClick={() => setCurrentSection("letters")}
              className={currentSection === "letters" ? "active" : ""}
            >
              Cartas de Amor
            </button>
            <button onClick={() => setCurrentSection("future")} className={currentSection === "future" ? "active" : ""}>
              Nosso Futuro
            </button>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      {currentSection === "home" && (
        <section className="hero-section">
          <div className="hero-content">
            <div className="couple-photo">
              <img src="/principal.jpg" alt="Nossa foto juntos no parque" />
            </div>
            <h1 className="hero-title">1 Coríntios 13:4</h1>
            <p className="hero-subtitle">
              "O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha."
            </p>

            {/* Time Counter */}
            <div className="time-counter">
              <h3>Juntos há:</h3>
              <div className="counter-grid">
                <div className="counter-item">
                  <span className="counter-number">{timeElapsed.days}</span>
                  <span className="counter-label">Dias</span>
                </div>
                <div className="counter-item">
                  <span className="counter-number">{timeElapsed.hours}</span>
                  <span className="counter-label">Horas</span>
                </div>
                <div className="counter-item">
                  <span className="counter-number">{timeElapsed.minutes}</span>
                  <span className="counter-label">Minutos</span>
                </div>
                <div className="counter-item">
                  <span className="counter-number">{timeElapsed.seconds}</span>
                  <span className="counter-label">Segundos</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Timeline Section */}
      {currentSection === "timeline" && (
        <section className="timeline-section">
          <div className="container">
            <h2 className="section-title">Nossa Linha do Tempo</h2>
            <div className="timeline">
              {timelineEvents.map((event, index) => (
                <div key={index} className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}>
                  <div className="timeline-content">
                    <div className="timeline-image">
                      <img src={event.image || "/placeholder.svg"} alt={event.title} />
                    </div>
                    <div className="timeline-text">
                      <span className="timeline-date">{event.date}</span>
                      <h3>{event.title}</h3>
                      <p>{event.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {currentSection === "gallery" && (
        <section className="gallery-section">
          <div className="container">
            <h2 className="section-title">Nossa Galeria de Momentos</h2>
            <div className="photo-grid">
              {galleryPhotos.map((photo, index) => (
                <div key={index} className="photo-item" onClick={() => setSelectedPhoto(index)}>
                  <img src={photo || "/placeholder.svg"} alt={`Momento ${index + 1}`} />
                  <div className="photo-overlay">
                    <Camera className="camera-icon" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Modal */}
          {selectedPhoto !== null && (
            <div className="photo-modal" onClick={() => setSelectedPhoto(null)}>
              <div className="modal-content">
                <img src={galleryPhotos[selectedPhoto] || "/placeholder.svg"} alt="Foto ampliada" />
                <button className="close-button" onClick={() => setSelectedPhoto(null)}>
                  ×
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Love Letters Section */}
      {currentSection === "letters" && (
        <section className="letters-section">
          <div className="container">
            <h2 className="section-title">Cartas de Amor</h2>
            <div className="letters-grid">
              {loveLetters.map((letter, index) => (
                <div key={index} className="letter-card">
                  <Mail className="letter-icon" />
                  <h3>{letter.title}</h3>
                  <p className="typewriter-text">{letter.content}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Future Plans Section */}
      {currentSection === "future" && (
        <section className="future-section">
          <div className="container">
            <h2 className="section-title">Nossos Sonhos e Planos</h2>
            <div className="future-grid">
              {futurePlans.map((plan, index) => (
                <div key={index} className="future-item">
                  <span className="future-icon">{plan.icon}</span>
                  <p>{plan.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
