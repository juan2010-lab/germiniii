
import React, { useState, useEffect } from 'react';
import {Menu, X, Leaf, Users, Recycle, BookOpen, Sprout, Heart, Award, Phone, Mail, MapPin, ChevronDown, MessageCircleDashed as MessageCircle, Star, ArrowRight} from 'lucide-react';

declare global {
  interface Window {
    AOS: any;
  }
}

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Inicializar AOS
    if (window.AOS) {
      window.AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
      });
    }

    // Scroll spy para navegação ativa
    const handleScroll = () => {
      const sections = ['home', 'missao', 'como-funciona', 'servicos', 'impacto', 'galeria', 'depoimentos', 'faq', 'contato'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const whatsappNumber = "5575999999999"; // Substitua pelo número real
  const whatsappMessage = "Olá! Gostaria de saber mais sobre o Projeto Germinar.";

  return (
    <div className="min-h-screen bg-white font-['Poppins']">
      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-green-800">Projeto Germinar</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'home', label: 'Início' },
                { id: 'missao', label: 'Nossa Missão' },
                { id: 'como-funciona', label: 'Como Funciona' },
                { id: 'servicos', label: 'Serviços' },
                { id: 'impacto', label: 'Impacto' },
                { id: 'galeria', label: 'Galeria' },
                { id: 'depoimentos', label: 'Depoimentos' },
                { id: 'faq', label: 'FAQ' },
                { id: 'contato', label: 'Contato' }
              ].map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => scrollToSection(id)}
                  className={`text-sm font-medium transition-colors hover:text-green-600 ${
                    activeSection === id ? 'text-green-600' : 'text-gray-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-3">
                {[
                  { id: 'home', label: 'Início' },
                  { id: 'missao', label: 'Nossa Missão' },
                  { id: 'como-funciona', label: 'Como Funciona' },
                  { id: 'servicos', label: 'Serviços' },
                  { id: 'impacto', label: 'Impacto' },
                  { id: 'galeria', label: 'Galeria' },
                  { id: 'depoimentos', label: 'Depoimentos' },
                  { id: 'faq', label: 'FAQ' },
                  { id: 'contato', label: 'Contato' }
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="text-left py-2 text-gray-700 hover:text-green-600 transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section 
        id="home" 
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, rgba(34, 197, 94, 0.9) 0%, rgba(22, 163, 74, 0.8) 50%, rgba(21, 128, 61, 0.9) 100%), url('https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop') center/cover`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div data-aos="fade-up" data-aos-delay="200">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Projeto <span className="text-green-300">Germinar</span>
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transformando resíduos orgânicos em vida através da compostagem e hortas comunitárias no IFBA
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('missao')}
                className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-300 shadow-xl flex items-center space-x-2"
              >
                <span>Saiba Mais</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href={`https://wa.me/${5577991821749}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300 shadow-xl flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Leaf className="w-16 h-16 text-white animate-pulse" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <Sprout className="w-20 h-20 text-white animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </section>

      {/* Nossa Missão */}
      <section id="missao" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
                Nossa Missão
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                O Projeto Germinar nasceu da necessidade de criar uma consciência ambiental sustentável dentro do IFBA, 
                transformando resíduos orgânicos em recursos valiosos através da compostagem e do cultivo de hortas comunitárias.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Nosso objetivo é educar, engajar e empoderar a comunidade acadêmica para práticas sustentáveis, 
                criando um ciclo virtuoso de preservação ambiental e segurança alimentar.
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-700 font-semibold">Sustentabilidade com propósito</span>
              </div>
            </div>
            <div data-aos="fade-left" data-aos-delay="200">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/4503821/pexels-photo-4503821.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop" 
                  alt="Horta comunitária" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-600 rounded-full flex items-center justify-center shadow-xl">
                  <Leaf className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              Como Funciona
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Um processo simples e eficiente que transforma resíduos em recursos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Recycle className="w-12 h-12" />,
                title: "Coleta",
                description: "Recolhemos resíduos orgânicos da comunidade acadêmica de forma organizada e sustentável."
              },
              {
                icon: <Sprout className="w-12 h-12" />,
                title: "Compostagem",
                description: "Transformamos os resíduos em adubo orgânico de alta qualidade através de técnicas de compostagem."
              },
              {
                icon: <Leaf className="w-12 h-12" />,
                title: "Plantio",
                description: "Utilizamos o composto para cultivar hortas comunitárias com alimentos frescos e saudáveis."
              },
              {
                icon: <BookOpen className="w-12 h-12" />,
                title: "Educação",
                description: "Promovemos oficinas e atividades educativas sobre sustentabilidade e agricultura urbana."
              }
            ].map((step, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-4">{step.title}</h3>
                <p className="text-gray-700 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma gama completa de atividades para promover a sustentabilidade
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Coleta de Resíduos Orgânicos",
                description: "Sistema organizado de coleta seletiva de resíduos orgânicos em todo o campus do IFBA.",
                image: "https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              },
              {
                title: "Estações de Compostagem",
                description: "Instalação e manutenção de composteiras em pontos estratégicos do campus.",
                image: "https://images.pexels.com/photos/4503735/pexels-photo-4503735.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              },
              {
                title: "Oficinas Educativas",
                description: "Workshops sobre compostagem, agricultura urbana e sustentabilidade ambiental.",
                image: "https://images.pexels.com/photos/8867434/pexels-photo-8867434.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              },
              {
                title: "Mutirões Comunitários",
                description: "Eventos colaborativos para plantio, colheita e manutenção das hortas comunitárias.",
                image: "https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              }
            ].map((service, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-green-800 mb-4">{service.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impacto */}
      <section id="impacto" className="py-20 bg-green-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nosso Impacto
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Números que demonstram nossa contribuição para um futuro mais sustentável
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "2.5",
                unit: "toneladas",
                label: "Resíduos Transformados",
                icon: <Recycle className="w-8 h-8" />
              },
              {
                number: "150",
                unit: "+",
                label: "Participantes Ativos",
                icon: <Users className="w-8 h-8" />
              },
              {
                number: "12",
                unit: "hortas",
                label: "Hortas Comunitárias",
                icon: <Sprout className="w-8 h-8" />
              },
              {
                number: "48",
                unit: "oficinas",
                label: "Oficinas Realizadas",
                icon: <BookOpen className="w-8 h-8" />
              }
            ].map((stat, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-500 transition-colors duration-300">
                  {stat.icon}
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  {stat.number}<span className="text-green-300">{stat.unit}</span>
                </div>
                <p className="text-green-100 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              Galeria
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Momentos especiais do nosso projeto em ação
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "https://images.pexels.com/photos/4503821/pexels-photo-4503821.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop",
              "https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop",
              "https://images.pexels.com/photos/4503735/pexels-photo-4503735.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop",
              "https://images.pexels.com/photos/8867434/pexels-photo-8867434.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop",
              "https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop",
              "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=500&h=400&fit=crop"
            ].map((image, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <img 
                  src={image} 
                  alt={`Galeria ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-800/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <span className="text-white font-semibold">Projeto Germinar</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              Depoimentos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O que nossa comunidade diz sobre o projeto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Juan Viana",
                role: "Estudante do IFBA",
                text: "“Projetos como esse mostram que mudança começa perto da gente.”",
                rating: 5
              },
              {
                name: "João Santos",
                role: "Professora de Quimica",
                text: "Uma iniciativa fantástica que conecta teoria e prática.",
                rating: 5
              },
              {
                name: "Kiara dos Santos",
                role: "Estudante do IFBA",
                text: "Participar dos mutirões tem sido uma experiência incrível. É gratificante ver nosso lixo se transformar em alimento.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tire suas dúvidas sobre o Projeto Germinar
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "Como posso participar do Projeto Germinar?",
                answer: "Você pode participar de várias formas: separando seus resíduos orgânicos, participando das oficinas educativas, ajudando nos mutirões de plantio ou simplesmente divulgando o projeto. Entre em contato conosco para saber mais!"
              },
              {
                question: "Que tipos de resíduos podem ser compostados?",
                answer: "Aceitamos cascas de frutas e verduras, borra de café, cascas de ovos, restos de alimentos vegetais, folhas secas e outros materiais orgânicos. Não aceitamos carnes, laticínios, óleos ou alimentos processados."
              },
              {
                question: "Quanto tempo leva para produzir o composto?",
                answer: "O processo de compostagem leva aproximadamente 60 a 90 dias, dependendo das condições climáticas e dos materiais utilizados. Nosso composto é rico em nutrientes e perfeito para as hortas."
              },
              {
                question: "As hortas são abertas para toda a comunidade?",
                answer: "Sim! As hortas comunitárias são espaços abertos para toda a comunidade acadêmica. Organizamos mutirões regulares para plantio, cuidado e colheita, onde todos podem participar e aprender."
              },
              {
                question: "Como o projeto contribui para a educação ambiental?",
                answer: "Oferecemos oficinas práticas, palestras, workshops e atividades hands-on que conectam teoria e prática. Os participantes aprendem sobre sustentabilidade, agricultura urbana e economia circular de forma prática e engajante."
              }
            ].map((faq, index) => (
              <div 
                key={index}
                data-aos="fade-up" 
                data-aos-delay={index * 100}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg overflow-hidden"
              >
                <details className="group">
                  <summary className="p-6 cursor-pointer list-none flex items-center justify-between hover:bg-green-100 transition-colors duration-300">
                    <h3 className="text-lg font-semibold text-green-800 pr-4">{faq.question}</h3>
                    <ChevronDown className="w-5 h-5 text-green-600 group-open:rotate-180 transition-transform duration-300" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-gradient-to-br from-green-800 to-emerald-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Entre em Contato
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Vamos juntos construir um futuro mais sustentável
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Informações de Contato */}
            <div data-aos="fade-right">
              <h3 className="text-2xl font-bold mb-8">Fale Conosco</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Telefone</p>
                    <p className="text-green-100">(77) 99182-1749</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">E-mail</p>
                    <p className="text-green-100">germinar@ifba.edu.br</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">Localização</p>
                    <p className="text-green-100">IFBA - Campus Salvador</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={`https://wa.me/${5577991821749}?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-green-600 hover:bg-green-500 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Fale no WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Formulário de Contato */}
            <div data-aos="fade-left">
              <form className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-xl">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Nome Completo</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">E-mail</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      placeholder="seu@email.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">Assunto</label>
                    <input
                      type="text"
                      id="subject"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      placeholder="Como posso ajudar?"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Mensagem</label>
                    <textarea
                      id="message"
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Sua mensagem..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-500 text-white py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-2"
                  >
                    <span>Enviar Mensagem</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Logo e Descrição */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Projeto Germinar</span>
              </div>
              <p className="text-green-100 leading-relaxed">
                Transformando resíduos em vida através da compostagem e hortas comunitárias no IFBA.
              </p>
            </div>

            {/* Links Rápidos */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
              <div className="space-y-2">
                {[
                  { id: 'missao', label: 'Nossa Missão' },
                  { id: 'servicos', label: 'Serviços' },
                  { id: 'galeria', label: 'Galeria' },
                  { id: 'contato', label: 'Contato' }
                ].map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className="block text-green-100 hover:text-white transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contato */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-green-100">
                <p>IFBA - Campus Salvador</p>
                <p>germinar@ifba.edu.br</p>
                <p>(75) 99999-9999</p>
              </div>
            </div>
          </div>

          <div className="border-t border-green-800 mt-8 pt-8 text-center">
            <p className="text-green-100">
              © 2024 Projeto Germinar - IFBA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
