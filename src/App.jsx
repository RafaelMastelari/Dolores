import React from 'react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  MessageCircle,
  Activity,
  Heart,
  ShieldCheck,
  CheckCircle2,
  Award,
  Users,
  Sparkles
} from 'lucide-react';

function App() {
  const WHATSAPP_NUMBER = "5511993989494";
  const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20podol%C3%B3gica.`;

  const reviews = [
    {
      id: 1,
      author: "Amanda Macedo",
      initial: "A",
      text: "Fui atendida pela podologa Dolores e simplesmente amei!! Fui muito bem recebida e ela explicou tudo o que iria fazer, muito simpática e atenciosa. Com certeza vou continuar o tratamento e seguir os cuidados que foi recomendado.",
      stars: 5
    },
    {
      id: 2,
      author: "Beatriz Amelotti",
      initial: "B",
      text: "Além de muito preparada com aparelhos, a Dolores mostrou muito conhecimento e paciência de explicar o que seria feito no procedimento e o que causou o meu problema, nos mínimos detalhes tirando todas as minhas dúvidas.",
      stars: 5
    },
    {
      id: 3,
      author: "Priscila Rosa",
      initial: "P",
      text: "Dolores fez um trabalho incrível e minucioso nos meus pés, com muito cuidado, carinho e dedicação. Com certeza voltarei sempre!",
      stars: 5
    }
  ];

  const galleryPhotos = [
    {
      src: "/images/consultorio.jpg",
      title: "Nosso Consultório",
      desc: "Ambiente preparado para o seu conforto"
    },
    {
      src: "/images/atendimento.jpg",
      title: "Atendimento Profissional",
      desc: "Tratamento com equipamentos modernos"
    },
    {
      src: "/images/tratamento.png",
      title: "Tratamento Especializado",
      desc: "Cuidado completo com seus pés"
    },
    {
      src: "/images/cuidado-maos.png",
      title: "Cuidado e Dedicação",
      desc: "Atenção em cada detalhe"
    }
  ];

  return (
    <>
      {/* Floating WhatsApp */}
      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="floating-whatsapp" aria-label="WhatsApp">
        <MessageCircle size={28} />
      </a>

      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <div className="hero-content">

            <h1 className="hero-title">
              Podologia <span>Dolores Melo</span>
            </h1>
            <p className="hero-subtitle">
              Especialista na saúde e beleza dos seus pés e mãos. Tratamento profissional, seguro e humanizado para o seu bem-estar.
            </p>
            <div className="hero-actions">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <MessageCircle size={20} />
                Agendar Avaliação
              </a>
              <a href="#localizacao" className="btn btn-outline">
                Ver Localização
              </a>
            </div>

          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="section about-section" id="sobre">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrapper">
              <img 
                src="/images/dolores.png" 
                alt="Dolores Melo - Podóloga profissional em seu consultório" 
                className="about-image"
              />
            </div>
            <div className="about-content">
              <h2>Conheça a Dolores Melo</h2>
              <p>
                Podóloga especializada com anos de experiência no cuidado integral da saúde dos pés e mãos. 
                Dolores é reconhecida por seu atendimento humanizado, onde cada paciente recebe atenção 
                individualizada e explicações detalhadas sobre todo o procedimento.
              </p>
              <p>
                Com uma clínica equipada com tecnologia de ponta e seguindo os mais rigorosos padrões de 
                biossegurança, Dolores garante tratamentos eficazes, seguros e confortáveis.
              </p>
              <ul className="about-highlights">
                <li>
                  <Award size={20} />
                  Profissional certificada e qualificada
                </li>
                <li>
                  <Users size={20} />
                  +52 avaliações 5 estrelas no Google
                </li>
                <li>
                  <ShieldCheck size={20} />
                  Instrumentos 100% esterilizados em autoclave
                </li>
                <li>
                  <Sparkles size={20} />
                  Equipamentos modernos e de última geração
                </li>
              </ul>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <MessageCircle size={20} />
                Fale com a Dolores
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section" id="servicos">
        <div className="container">
          <h2 className="section-title">Especialidades e Tratamentos</h2>
          <p className="section-subtitle">
            Técnicas avançadas e equipamentos esterilizados para garantir o melhor resultado e aliviar suas dores.
          </p>
          
          <div className="grid md:grid-cols-3">
            <div className="service-card">
              <div className="service-icon">
                <Activity size={32} />
              </div>
              <h3 className="service-title">Tratamento de Unha Encravada</h3>
              <p className="service-text">
                Alívio imediato e tratamento especializado para unhas encravadas e inflamadas, com técnicas que minimizam o desconforto e evitam recorrências.
              </p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <Heart size={32} />
              </div>
              <h3 className="service-title">Saúde dos Pés e Mãos</h3>
              <p className="service-text">
                Cuidado completo para a saúde da sua pele e unhas, tratando ressecamento, calosidades e garantindo pés macios e bonitos.
              </p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <ShieldCheck size={32} />
              </div>
              <h3 className="service-title">Biossegurança</h3>
              <p className="service-text">
                Atendimento com os mais altos padrões de higiene. Todos os instrumentos são rigorosamente esterilizados em autoclave.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="section gallery-section" id="fotos">
        <div className="container">
          <h2 className="section-title">Nosso Espaço</h2>
          <p className="section-subtitle">
            Conheça nosso ambiente acolhedor, profissional e preparado para cuidar de você com todo o conforto.
          </p>

          <div className="gallery-grid">
            {galleryPhotos.map((photo, index) => (
              <div key={index} className="gallery-item">
                <img src={photo.src} alt={photo.title} />
                <div className="gallery-overlay">
                  <h4>{photo.title}</h4>
                  <p>{photo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="section reviews-section" id="avaliacoes">
        <div className="container">
          <h2 className="section-title">O que dizem nossos clientes</h2>
          <p className="section-subtitle">
            A satisfação e o alívio dos nossos pacientes são nossa maior recompensa.
          </p>

          <div className="rating-summary">
            <div className="rating-number">5,0</div>
            <div className="rating-stars-large">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={28} fill="currentColor" />
              ))}
            </div>
            <div className="rating-text">Baseado em 52 avaliações no Google</div>
          </div>

          <div className="grid md:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="review-avatar">
                    {review.initial}
                  </div>
                  <div>
                    <div className="review-author">{review.author}</div>
                    <div className="review-stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="review-text">"{review.text}"</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="mb-4" style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>
              "Ótima profissional, ótimo atendimento e ótimos preços." — Cliente
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="section contact-section" id="localizacao">
        <div className="container">
          <h2 className="section-title">Onde nos encontrar</h2>
          <p className="section-subtitle">
            Venha nos visitar e agende seu horário. Estamos prontos para cuidar de você.
          </p>

          <div className="contact-grid mt-8">
            <div className="contact-info-card">
              <div className="contact-item">
                <MapPin className="contact-item-icon" size={24} />
                <div className="contact-item-content">
                  <h4>Endereço</h4>
                  <p>Av. Dep. Cantídio Sampaio, 1.111<br />Sala 5 e 6 - Vila Penteado<br />São Paulo - SP, 02866-185</p>
                </div>
              </div>

              <div className="contact-item">
                <Phone className="contact-item-icon" size={24} />
                <div className="contact-item-content">
                  <h4>Telefone / WhatsApp</h4>
                  <p>(11) 99398-9494</p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-4" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    <MessageCircle size={16} /> Enviar Mensagem
                  </a>
                </div>
              </div>

              <div className="contact-item">
                <Clock className="contact-item-icon" size={24} />
                <div className="contact-item-content">
                  <h4>Horário de Funcionamento</h4>
                  <p>Segunda a Sexta: Aberto até as 18:00</p>
                  <p className="mt-2" style={{ color: 'var(--secondary)' }}>
                    <CheckCircle2 size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }}/> 
                    Atendimento com hora marcada
                  </p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.3905068412853!2d-46.68535192367746!3d-23.48242465868205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef8e11aebf7e7%3A0x6b8a8b139db08c35!2sAv.%20Dep.%20Cant%C3%ADdio%20Sampaio%2C%201111%20-%20Vila%20Souza%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002866-001!5e0!3m2!1spt-BR!2sbr!4v1716301234567!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Podologia Dolores Melo">
              </iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-logo">Podologia Dolores Melo</div>
          <p>© {new Date().getFullYear()} - Todos os direitos reservados.</p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', opacity: 0.7 }}>
            Saúde dos Pés e Mãos!
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
