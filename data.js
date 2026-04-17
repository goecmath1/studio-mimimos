// Dados do catálogo Studio MiMimos
window.CATALOG_DATA = {
  categories: [
    { id: "todos", name: "Ver tudo", count: 42 },
    { id: "lembrancinhas-aniversario", name: "Lembrancinhas de aniversário", count: 14 },
    { id: "lembrancinhas-infantis", name: "Festa infantil", count: 10 },
    { id: "lembrancinhas-casamento", name: "Casamento", count: 6 },
    { id: "cha-de-bebe", name: "Chá de bebê e revelação", count: 7 },
    { id: "cestas-presente", name: "Cestas de presente", count: 8 },
    { id: "mimos-personalizados", name: "Presentes personalizados", count: 12 },
    { id: "impressao-3d", name: "Impressão 3D", count: 9 },
    { id: "topos-bolo", name: "Topos de bolo", count: 5 },
    { id: "chaveiros", name: "Chaveiros", count: 8 },
    { id: "canecas", name: "Canecas e copos", count: 7 },
    { id: "quadros-placas", name: "Quadros e plaquinhas", count: 6 },
    { id: "dia-das-maes", name: "Dia das Mães", count: 4 },
    { id: "dia-dos-namorados", name: "Dia dos Namorados", count: 4 },
    { id: "corporativo", name: "Brindes corporativos", count: 5 },
    { id: "kits-festa", name: "Kits de festa", count: 7 },
  ],

  products: [
    // Lembrancinhas de aniversário
    { id: 1, cat: "lembrancinhas-aniversario", name: "Mini sabonete com tag personalizada", price: 4.50, unit: "unidade", placeholder: "sabonete" },
    { id: 2, cat: "lembrancinhas-aniversario", name: "Tubete decorado tema safári", price: 1.80, unit: "unidade", placeholder: "tubete" },
    { id: 3, cat: "lembrancinhas-aniversario", name: "Caixinha kraft com fita de cetim", price: 1.70, unit: "unidade", placeholder: "caixinha" },
    { id: 4, cat: "lembrancinhas-aniversario", name: "Marca-página em papel perolado", price: 0.76, unit: "unidade", placeholder: "marcador" },
    { id: 5, cat: "lembrancinhas-aniversario", name: "Latinha mint com rótulo personalizado", price: 3.40, unit: "unidade", placeholder: "latinha" },
    { id: 6, cat: "lembrancinhas-aniversario", name: "Squeeze infantil 300ml com nome", price: 12.90, unit: "unidade", placeholder: "squeeze" },
    { id: 7, cat: "lembrancinhas-aniversario", name: "Potinho de slime temático", price: 4.50, unit: "unidade", placeholder: "potinho" },
    { id: 8, cat: "lembrancinhas-aniversario", name: "Kit massinha com rolinho", price: 9.80, unit: "unidade", placeholder: "massinha" },
    { id: 9, cat: "lembrancinhas-aniversario", name: "Bolhinha de sabão customizada", price: 2.25, unit: "unidade", placeholder: "bolha" },
    { id: 10, cat: "lembrancinhas-aniversario", name: "Chaveirinho em acrílico com foto", price: 8.50, unit: "unidade", placeholder: "chaveiro" },
    { id: 11, cat: "lembrancinhas-aniversario", name: "Sacolinha surpresa em papel kraft", price: 3.80, unit: "unidade", placeholder: "sacolinha" },
    { id: 12, cat: "lembrancinhas-aniversario", name: "Kit giz de cera com caderninho", price: 6.00, unit: "unidade", placeholder: "giz" },
    { id: 13, cat: "lembrancinhas-aniversario", name: "Caixinha milk com topper em MDF", price: 3.90, unit: "unidade", placeholder: "milk" },
    { id: 14, cat: "lembrancinhas-aniversario", name: "Plaquinha divertida em MDF", price: 3.20, unit: "unidade", placeholder: "plaquinha" },

    // Festa infantil
    { id: 15, cat: "lembrancinhas-infantis", name: "Kit pintura facial com pincel", price: 7.50, unit: "unidade", placeholder: "pintura" },
    { id: 16, cat: "lembrancinhas-infantis", name: "Livrinho de colorir com giz", price: 3.60, unit: "unidade", placeholder: "livro" },
    { id: 17, cat: "lembrancinhas-infantis", name: "Pirulito gourmet com tag", price: 1.95, unit: "unidade", placeholder: "pirulito" },
    { id: 18, cat: "lembrancinhas-infantis", name: "Dedoche de feltro (fazendinha)", price: 4.20, unit: "unidade", placeholder: "dedoche" },
    { id: 19, cat: "lembrancinhas-infantis", name: "Bolinha de gude em saquinho", price: 2.10, unit: "unidade", placeholder: "bolinha" },
    { id: 20, cat: "lembrancinhas-infantis", name: "Jogo da velha em madeira", price: 11.00, unit: "unidade", placeholder: "jogo" },

    // Cestas de presente
    { id: 21, cat: "cestas-presente", name: "Cesta café da manhã — média", price: 189.00, unit: "cesta", placeholder: "cesta café" },
    { id: 22, cat: "cestas-presente", name: "Cesta spa com sais e sabonetes", price: 245.00, unit: "cesta", placeholder: "cesta spa" },
    { id: 23, cat: "cestas-presente", name: "Cesta com chocolates variados", price: 158.00, unit: "cesta", placeholder: "cesta choc" },
    { id: 24, cat: "cestas-presente", name: "Cesta vinho e queijos", price: 298.00, unit: "cesta", placeholder: "cesta vinho" },
    { id: 25, cat: "cestas-presente", name: "Cesta maternidade azul", price: 175.00, unit: "cesta", placeholder: "cesta bebê" },

    // Impressão 3D
    { id: 26, cat: "impressao-3d", name: "Topo de bolo 3D personalizado", price: 45.00, unit: "unidade", placeholder: "topo 3d" },
    { id: 27, cat: "impressao-3d", name: "Miniatura de boneco (até 8cm)", price: 89.00, unit: "unidade", placeholder: "miniatura" },
    { id: 28, cat: "impressao-3d", name: "Porta-trecos geométrico", price: 32.50, unit: "unidade", placeholder: "porta-trecos" },
    { id: 29, cat: "impressao-3d", name: "Luminária lua com nome", price: 124.00, unit: "unidade", placeholder: "luminária" },
    { id: 30, cat: "impressao-3d", name: "Chaveiro em PLA com nome", price: 14.00, unit: "unidade", placeholder: "chaveiro 3d" },

    // Presentes personalizados
    { id: 31, cat: "mimos-personalizados", name: "Kit papelaria com nome", price: 58.00, unit: "kit", placeholder: "papelaria" },
    { id: 32, cat: "mimos-personalizados", name: "Almofada com foto bordada", price: 72.00, unit: "unidade", placeholder: "almofada" },
    { id: 33, cat: "mimos-personalizados", name: "Caneca mágica com foto", price: 34.90, unit: "unidade", placeholder: "caneca mágica" },
    { id: 34, cat: "mimos-personalizados", name: "Moleskine com nome gravado", price: 48.00, unit: "unidade", placeholder: "moleskine" },

    // Chá de bebê
    { id: 35, cat: "cha-de-bebe", name: "Caixinha lembrança maternidade", price: 4.80, unit: "unidade", placeholder: "maternidade" },
    { id: 36, cat: "cha-de-bebe", name: "Sabonetinho formato pezinho", price: 3.10, unit: "unidade", placeholder: "pezinho" },

    // Chaveiros
    { id: 37, cat: "chaveiros", name: "Chaveiro acrílico com foto", price: 16.90, unit: "unidade", placeholder: "chaveiro foto" },
    { id: 38, cat: "chaveiros", name: "Chaveiro em resina com nome", price: 22.00, unit: "unidade", placeholder: "chaveiro resina" },

    // Canecas
    { id: 39, cat: "canecas", name: "Caneca cerâmica 300ml full color", price: 29.90, unit: "unidade", placeholder: "caneca" },
    { id: 40, cat: "canecas", name: "Copo térmico 500ml personalizado", price: 64.00, unit: "unidade", placeholder: "copo térmico" },

    // Topos de bolo
    { id: 41, cat: "topos-bolo", name: "Topo em MDF com glitter", price: 24.00, unit: "unidade", placeholder: "topo MDF" },
    { id: 42, cat: "topos-bolo", name: "Topo em acrílico espelhado", price: 38.00, unit: "unidade", placeholder: "topo acrílico" },
  ],
};
