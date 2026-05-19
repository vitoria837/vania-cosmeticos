export default function VaniaCosmeticos() {
  const whatsappLink = "https://wa.me/5585988958146?text=Olá%20💖%20Quero%20conhecer%20os%20produtos%20da%20Vânia%20Cosméticos";

  const categorias = [
    "Skincare",
    "Perfumes",
    "Capilar",
    "Maquiagem",
    "Autocuidado",
    "Kits",
  ];

  const produtos = [
    {
      nome: "Kit Skincare Glow",
      preco: "R$ 89,90",
      imagem:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    },
    {
      nome: "Perfume Feminino Elegance",
      preco: "R$ 129,90",
      imagem:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1200&auto=format&fit=crop",
    },
    {
      nome: "Linha Capilar Premium",
      preco: "R$ 74,90",
      imagem:
        "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-white font-bold text-lg shadow-lg">
              V
            </div>
            <div>
              <h1 className="text-2xl font-bold text-pink-500">
                Vânia Cosméticos
              </h1>
              <p className="text-sm text-gray-500">
                Beleza & Autocuidado
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#inicio" className="hover:text-pink-500 transition">
              Início
            </a>
            <a href="#categorias" className="hover:text-pink-500 transition">
              Categorias
            </a>
            <a href="#produtos" className="hover:text-pink-500 transition">
              Produtos
            </a>
            <a href="#feedbacks" className="hover:text-pink-500 transition">
              Feedbacks
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-full shadow-lg transition"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-gradient-to-br from-pink-100 via-white to-pink-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Sua beleza merece o melhor
            </span>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-6">
              Cosméticos que elevam sua autoestima 💖
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              Produtos de skincare, perfumes, maquiagem, capilar e
              autocuidado escolhidos com carinho para realçar sua beleza.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={whatsappLink}
                target="_blank"
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg shadow-xl transition"
              >
                Comprar Agora
              </a>

              <a
                href="https://www.instagram.com/vania_cosmeticos_oficial"
                target="_blank"
                className="border border-pink-300 text-pink-500 hover:bg-pink-50 px-8 py-4 rounded-full text-lg transition"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-pink-300 blur-3xl opacity-20 rounded-full"></div>
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop"
              alt="Cosméticos"
              className="relative rounded-[40px] shadow-2xl w-full object-cover h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section id="categorias" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h3 className="text-4xl font-bold">Nossas Categorias</h3>
            <p className="text-gray-500 mt-4">
              Tudo que você precisa para se sentir incrível.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categorias.map((categoria) => (
              <div
                key={categoria}
                className="bg-pink-50 hover:bg-pink-100 transition rounded-3xl p-8 text-center shadow-sm hover:shadow-xl"
              >
                <div className="text-4xl mb-4">💖</div>
                <h4 className="font-semibold text-lg">{categoria}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUTOS */}
      <section id="produtos" className="py-20 bg-pink-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h3 className="text-4xl font-bold">Mais Vendidos</h3>
            <p className="text-gray-600 mt-4">
              Os favoritos das nossas clientes ✨
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {produtos.map((produto) => (
              <div
                key={produto.nome}
                className="bg-white rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="w-full h-80 object-cover"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-bold">{produto.nome}</h4>

                  <p className="text-pink-500 text-2xl font-bold mt-4">
                    {produto.preco}
                  </p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    className="mt-6 block text-center bg-pink-500 hover:bg-pink-600 text-white py-4 rounded-2xl transition"
                  >
                    Comprar no WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          {[
            "Entrega rápida 🚚",
            "Produtos originais ✨",
            "Atendimento personalizado 💖",
            "Promoções especiais 🎁",
          ].map((item) => (
            <div
              key={item}
              className="bg-pink-50 rounded-3xl p-8 text-center shadow-sm"
            >
              <h4 className="font-bold text-xl">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* FEEDBACKS */}
      <section id="feedbacks" className="py-20 bg-pink-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold">Clientes Apaixonadas 💕</h3>
          <p className="text-gray-600 mt-4 mb-12">
            Feedbacks reais de quem ama a Vânia Cosméticos.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-[30px] p-8 shadow-lg"
              >
                <div className="text-5xl mb-4">💖</div>
                <p className="text-gray-600 leading-relaxed">
                  “Atendimento maravilhoso e produtos incríveis. Já quero
                  comprar novamente!”
                </p>
                <h5 className="font-bold mt-6">Cliente satisfeita ✨</h5>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-24 bg-gradient-to-r from-pink-500 to-pink-400 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-5xl font-bold leading-tight">
            Seu cantinho de autocuidado começa aqui 💖
          </h3>

          <p className="text-xl mt-6 opacity-90">
            Faça seu pedido diretamente pelo WhatsApp e descubra os produtos
            que vão transformar sua rotina de beleza.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            className="inline-block mt-10 bg-white text-pink-500 px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:scale-105 transition"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-10 border-t border-pink-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-bold text-pink-500">
              Vânia Cosméticos
            </h4>
            <p className="text-gray-500 mt-2">
              Beleza, autoestima e autocuidado ✨
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="font-semibold">Instagram</p>
            <a
              href="https://www.instagram.com/vania_cosmeticos_oficial"
              target="_blank"
              className="text-pink-500"
            >
              @vania_cosmeticos_oficial
            </a>

            <p className="font-semibold mt-4">WhatsApp</p>
            <a href={whatsappLink} className="text-pink-500">
              +55 85 98895-8146
            </a>
          </div>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE */}
      <a
        href={whatsappLink}
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-2xl z-50"
      >
        💬
      </a>
    </div>
  );
}
