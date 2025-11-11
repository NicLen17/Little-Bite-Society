import { useState, useEffect } from 'react';
import { Instagram, Phone, MapPin, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import logoImage from 'figma:asset/19825f528ce654b262c00bee5914dfb38a120502.png';
import waffleWrappedImage from 'figma:asset/83d7811ffa932115cfd1adb38d5553081912542c.png';
import morangoImage from 'figma:asset/c2b3e83f6dcbeced45799a259d9c5238fabc71e5.png';
import empanadaChocolateImage from 'figma:asset/5a7585cf30d25d1b90cdf87e43806f569d200e9b.png';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const products = [
    {
      name: 'Alfajores M.R.D',
      price: '$3.000',
      image: 'https://images.unsplash.com/photo-1741768785646-956b38de4903?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmdlbnRpbmlhbiUyMGFsZmFqb3JlcyUyMGRlc3NlcnR8ZW58MXx8fHwxNzYyNzM4MjIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Alfajor Pistacho',
      price: '$3.500',
      image: 'https://images.unsplash.com/photo-1702745284678-aeb162be1380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXN0YWNoaW8lMjBkZXNzZXJ0fGVufDF8fHx8MTc2MjY5NTE3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Licuados',
      price: '$4.000',
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwc21vb3RoaWV8ZW58MXx8fHwxNzYyNzM3NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Waffle Kona',
      price: '$3.500',
      image: 'https://images.unsplash.com/photo-1721078917681-40f74d16d7b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YWZmbGUlMjBkZXNzZXJ0fGVufDF8fHx8MTc2MjczNzY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Empanada Chocolate',
      price: '$2.500',
      image: empanadaChocolateImage
    },
    {
      name: 'Cuchareable D.B.S',
      price: '$4.000',
      image: 'https://images.unsplash.com/photo-1635748501948-fd6ef8ca7812?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY3VwJTIwcGFyZmFpdHxlbnwxfHx8fDE3NjI3Mzc2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Cuchareable Franuí',
      price: '$4.000',
      image: 'https://images.unsplash.com/photo-1558234469-50fc184d1cc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwZGVzc2VydHxlbnwxfHx8fDE3NjI3Mzc2NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Morango Do Amore',
      price: '$5.000',
      image: morangoImage
    },
    {
      name: 'Pincho Fruta Cristal',
      price: '$2.500',
      image: 'https://images.unsplash.com/photo-1622219750989-f24af3d4a7ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdCUyMHNrZXdlcnN8ZW58MXx8fHwxNzYyNzM3NjQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Galletas (Cookies) 1/2 docena',
      price: '$6.000',
      image: 'https://images.unsplash.com/photo-1743623173733-d83928a33c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWVzJTIwY2hvY29sYXRlJTIwY2hpcHxlbnwxfHx8fDE3NjI2NDEwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'K-Pop',
      price: '$1.000',
      image: 'https://images.unsplash.com/photo-1721324447827-437cc25aa653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBkZXNzZXJ0fGVufDF8fHx8MTc2MjczNzY0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Waffle Wrapped',
      price: '$4.000',
      image: waffleWrappedImage
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0"
            >
              <img src={logoImage} alt="Little Bites Society" className="h-16 w-16 sm:h-20 sm:w-20 rounded-full" />
            </motion.div>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-[#8B5A3C] hover:text-[#E88BB1] transition-colors cursor-pointer"
              >
                Inicio
              </button>
              <button
                onClick={() => scrollToSection('nosotros')}
                className="text-[#8B5A3C] hover:text-[#E88BB1] transition-colors cursor-pointer"
              >
                Nosotros
              </button>
              <button
                onClick={() => scrollToSection('productos')}
                className="text-[#8B5A3C] hover:text-[#E88BB1] transition-colors cursor-pointer"
              >
                Productos
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="text-[#8B5A3C] hover:text-[#E88BB1] transition-colors cursor-pointer"
              >
                Contacto
              </button>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/little_bites.society"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 bg-gradient-to-r from-[#E88BB1] to-[#F4A3BA] text-white rounded-full hover:shadow-lg transition-shadow cursor-pointer"
              >
                ¡Hacé tu pedido!
              </motion.a>
            </div>

            <div className="md:hidden">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/little_bites.society"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gradient-to-r from-[#E88BB1] to-[#F4A3BA] text-white rounded-full cursor-pointer"
              >
                ¡Pedí!
              </motion.a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="inicio"
        className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #FFF8F0 0%, #FFE8E0 50%, #FFF0E8 100%)'
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-20 right-10 text-6xl opacity-20 animate-bounce" style={{ animationDuration: '3s' }}>
          🍓
        </div>
        <div className="absolute bottom-20 left-10 text-5xl opacity-20 animate-bounce" style={{ animationDuration: '4s' }}>
          🍪
        </div>
        <div className="absolute top-40 left-1/4 text-4xl opacity-20">✨</div>
        <div className="absolute bottom-40 right-1/4 text-4xl opacity-20">🫐</div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-7xl text-[#8B5A3C] mb-6 hero-title">
                El mejor sabor para vos 🍪
              </h1>
              <p className="text-xl sm:text-2xl text-[#A67C52] mb-8">
                Donde lo rico, lo viral y lo aesthetic se mezclan en cada mordida
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('productos')}
                className="px-8 py-4 bg-gradient-to-r from-[#E88BB1] to-[#F4A3BA] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                Descubrí nuestros sabores
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1743623173733-d83928a33c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29raWVzJTIwY2hvY29sYXRlJTIwY2hpcHxlbnwxfHx8fDE3NjI2NDEwNzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Productos destacados"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#E88BB1] rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-[#F4A3BA] rounded-full opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute top-10 right-20 text-5xl opacity-10">🍰</div>
        <div className="absolute bottom-10 left-20 text-5xl opacity-10">🧁</div>

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-[#E88BB1] mb-4 section-title">
              Nosotros
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#E88BB1] to-[#D4A574] mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-[#8B5A3C] leading-relaxed">
                Little Bite Society es una marca dedicada a ofrecer los más deliciosos postres y bebidas, 
                mezclando creatividad, sabor y presentación. Nuestro objetivo es brindar experiencias dulces 
                únicas con productos frescos, artesanales y con un toque especial.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="text-center p-4 bg-[#FFF8F0] rounded-2xl">
                  <div className="text-3xl mb-2">✨</div>
                  <p className="text-sm text-[#8B5A3C]">Artesanal</p>
                </div>
                <div className="text-center p-4 bg-[#FFF8F0] rounded-2xl">
                  <div className="text-3xl mb-2">💝</div>
                  <p className="text-sm text-[#8B5A3C]">Con amor</p>
                </div>
                <div className="text-center p-4 bg-[#FFF8F0] rounded-2xl">
                  <div className="text-3xl mb-2">🌟</div>
                  <p className="text-sm text-[#8B5A3C]">Único</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1646405530904-a48b466d8340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBpbmdyZWRpZW50c3xlbnwxfHx8fDE3NjI3Mzc2NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Ingredientes naturales"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1643354732515-fc8898682275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwYmFraW5nfGVufDF8fHx8MTc2MjczNzY0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Proceso artesanal"
                  className="w-full h-64 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Productos Section */}
      <section
        id="productos"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF8F0] to-[#FFE8E0] relative overflow-hidden"
      >
        <div className="absolute top-20 left-10 text-6xl opacity-10">🍒</div>
        <div className="absolute bottom-20 right-10 text-6xl opacity-10">🫐</div>

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-[#E88BB1] mb-4 section-title">
              Nuestros Productos
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#E88BB1] to-[#D4A574] mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-[#8B5A3C]">
              Cada creación es una obra de arte dulce 🎨
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#E88BB1] text-white px-3 py-1 rounded-full">
                    {product.price}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-[#8B5A3C]">{product.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Experience Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFE8E0]/30 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#E88BB1] to-[#F4A3BA] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 text-9xl opacity-10">💋</div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">💋</div>
                <p className="text-2xl sm:text-3xl mb-4 quote-text">
                  "Una experiencia dulce que se postea y se ama"
                </p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl">⭐</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#D4A574] to-[#C4956A] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 text-9xl opacity-10">🔥</div>
              <div className="relative z-10">
                <div className="text-5xl mb-4">🔥</div>
                <p className="text-2xl sm:text-3xl mb-4 quote-text">
                  "El sabor que conquista las redes y tu paladar"
                </p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-2xl">⭐</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contacto Section */}
      <section
        id="contacto"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFF8F0] to-[#FFE8E0] relative overflow-hidden"
      >
        <div className="absolute top-10 right-1/4 text-5xl opacity-10">🍓</div>
        <div className="absolute bottom-10 left-1/4 text-5xl opacity-10">🍪</div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl text-[#E88BB1] mb-4 section-title">
              Contacto
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#E88BB1] to-[#D4A574] mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-[#8B5A3C]">
              ¡Hacé tu pedido o consultanos lo que necesites! 💕
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl p-8 sm:p-12"
          >
            <div className="space-y-8">
              <motion.a
                whileHover={{ scale: 1.02 }}
                href="tel:3815950506"
                className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#FFF8F0] to-[#FFE8E0] rounded-2xl hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#E88BB1] to-[#F4A3BA] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-[#A67C52]">Teléfono</p>
                  <p className="text-xl text-[#8B5A3C]">3815950506</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.02 }}
                href="https://www.instagram.com/little_bites.society"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#FFF8F0] to-[#FFE8E0] rounded-2xl hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#E88BB1] to-[#F4A3BA] rounded-full flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-[#A67C52]">Instagram</p>
                  <p className="text-xl text-[#8B5A3C]">@little_bites.society</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-6 bg-gradient-to-r from-[#FFF8F0] to-[#FFE8E0] rounded-2xl"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#E88BB1] to-[#F4A3BA] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm text-[#A67C52]">Dirección</p>
                  <p className="text-xl text-[#8B5A3C]">Av. Gobernador del Campo 55</p>
                </div>
              </motion.div>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.instagram.com/little_bites.society"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-8 py-4 bg-gradient-to-r from-[#E88BB1] to-[#F4A3BA] text-white rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                Ver en Instagram
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#8B5A3C] to-[#A67C52] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center md:text-left">
              <img src={logoImage} alt="Little Bites Society" className="h-16 w-16 mx-auto md:mx-0 mb-4 rounded-full" />
              <p className="text-[#FFE8E0]">El mejor sabor para vos 🍪</p>
            </div>

            <div className="text-center">
              <h3 className="mb-4">Enlaces Rápidos</h3>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection('inicio')}
                  className="block mx-auto text-[#FFE8E0] hover:text-white transition-colors cursor-pointer"
                >
                  Inicio
                </button>
                <button
                  onClick={() => scrollToSection('productos')}
                  className="block mx-auto text-[#FFE8E0] hover:text-white transition-colors cursor-pointer"
                >
                  Productos
                </button>
                <button
                  onClick={() => scrollToSection('contacto')}
                  className="block mx-auto text-[#FFE8E0] hover:text-white transition-colors cursor-pointer"
                >
                  Contacto
                </button>
              </div>
            </div>

            <div className="text-center md:text-right">
              <h3 className="mb-4">Seguinos</h3>
              <a
                href="https://www.instagram.com/little_bites.society"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FFE8E0] hover:text-white transition-colors cursor-pointer"
              >
                <Instagram className="w-5 h-5" />
                @little_bites.society
              </a>
            </div>
          </div>

          <div className="border-t border-[#A67C52] pt-8 text-center text-[#FFE8E0]">
            <p>© 2025 Little Bites Society — El mejor sabor para vos 🍪</p>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-[#E88BB1] to-[#F4A3BA] text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center z-50 transition-all hover:scale-110 cursor-pointer"
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      )}

      {/* Add custom fonts via style tag */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Inter:wght@400;500;600;700&display=swap');
        
        .hero-title, .section-title, .quote-text {
          font-family: 'Pacifico', cursive;
        }
        
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
