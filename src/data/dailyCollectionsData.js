

const dailyCollections = [
  {
    id: 1,
    shop: "National Book House",
    logo: "https://i.pinimg.com/originals/52/d6/8f/52d68f30cb884486d88417fc2a210e39.png",
    contact: 9972656789,
    product: [
      { category: "upsc", name: "UPSC CIVIL", sub: true, level: 100, rate: 200, img: "/tnpsc1.png" },
      { category: "railway", name: "RAILWAY PAPERS", sub: true, level: 600, rate: null, img: "/neet1.png" },
    ],
  },
  {
    id: 2,
    shop: "Joy of Books",
    logo: "https://tse3.mm.bing.net/th/id/OIP.W1D2gTx0J2S_BWIf8uDObwHaC0?rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9876543201,
    product: [
      { category: "upsc", name: "UPSC CIVIL", sub: true, level: 100, rate: 200, img: "/tnpsc1.png" }, // same as shop 1
      { category: "railway", name: "RAILWAY PAPERS", sub: true, level: 800, rate: 200, img: "/neet2.png" },
    ],
  },
  {
    id: 3,
    shop: "Classic Book Store",
    logo: "https://tse3.mm.bing.net/th/id/OIP.KxlcUhPsUV1haDIKY1YCJAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9972656789,
    product: [
      { category: "upsc", name: "UPSC CIVIL", sub: false, level: 300, rate: 200, img: "/tnpsc3.png" },
      { category: "railway", name: "RAILWAY PAPERS", sub: true, level: 600, rate: null, img: "/neet1.png" }, // same as shop 1
    ],
  },
  {
    id: 4,
    shop: " Stationery world",
    logo: "https://static.wixstatic.com/media/8f4fc0_1bec6be37d7a42238592ed15df7a2984~mv2.png/v1/fit/w_2500,h_1330,al_c/8f4fc0_1bec6be37d7a42238592ed15df7a2984~mv2.png",
    contact: 9988776655,
    product: [
      { category: "stationery", name: "Ball Pen Pack", sub: false, level: null, rate: 50, img: "/pen.png" },
      { category: "stationery", name: "Pencil Set", sub: false, level: null, rate: 30, img: "/pencil.png" },
      { category: "stationery", name: "Notebook", sub: false, level: null, rate: 100, img: "/notebook.png" },
    ],
  },
  {
    id: 5,
    shop: "Students Corner",
    logo: "https://th.bing.com/th/id/OIP.MWGi-gFHS7R3cIyi8LiWKQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9876543210,
    product: [
      { category: "science", name: "Physics Basics", sub: true, level: 350, rate: 250, img: "/physics1.png" },
      { category: "stationery", name: "Notebook", sub: false, level: null, rate: 100, img: "/notebook.png" }, // same as shop 4
      { category: "stationery", name: "Geometry Box", sub: false, level: null, rate: 150, img: "/geometry.png" },
    ],
  },
  {
    id: 6,
    shop: "Smart Store",
    logo: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/1e2763160732163.63b9850b5c2e4.png",
    contact: 9123456789,
    product: [
      { category: "engineering", name: "JavaScript Guide", sub: true, level: 500, rate: 350, img: "/js1.png" },
      { category: "stationery", name: "Ball Pen Pack", sub: false, level: null, rate: 50, img: "/pen.png" }, // same as shop 4
      { category: "stationery", name: "Markers Set", sub: false, level: null, rate: 120, img: "/markers.png" },
    ],
  },
  {
    id: 7,
    shop: "Cozy cover",
    logo: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/32c956192867805.65e2300b12cdc.png",
    contact: 9234567890,
    product: [
      { category: "kids", name: "Alphabet Learning", sub: false, level: 50, rate: 100, img: "/alphabet.png" },
      { category: "stationery", name: "Notebook", sub: false, level: null, rate: 100, img: "/notebook.png" }, // same as shop 4 & 5
      { category: "stationery", name: "Eraser Pack", sub: false, level: null, rate: 20, img: "/eraser.png" },
    ],
  },
  {
    id: 8,
    shop: "Paper Pulse",
    logo: "https://tse4.mm.bing.net/th/id/OIP.zUw1zSauY6aqaRBfPSuECQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9345678901,
    product: [
      { category: "competition", name: "SSC Guide", sub: true, level: 700, rate: 350, img: "/ssc.png" },
      { category: "stationery", name: "Highlighter Set", sub: false, level: null, rate: 90, img: "/highlighter.png" },
      { category: "neet", name: "NEET Guide", sub: true, level: 800, rate: 200, img: "/neet2.png" }, // same as shop 2
    ],
  },
  {
    id: 9,
    shop: "Bound Beyond",
    logo: "https://www.quo-global.com/wp-content/uploads/2023/03/case-bb_feature_image.jpg.png",
    contact: 9456789012,
    product: [
      { category: "stationery", name: "Sketch Book", sub: false, level: null, rate: 120, img: "/sketch.png" },
      { category: "stationery", name: "Color Pencils", sub: false, level: null, rate: 80, img: "/colorpencil.png" },
      { category: "stationery", name: "Notebook", sub: false, level: null, rate: 100, img: "/notebook.png" }, // repeated
    ],
  },
  {
    id: 10,
    shop: "Play Time",
    logo: "https://i.redd.it/v4dpjyqhgxt81.jpg",
    contact: 9567890123,
    product: [
      { category: "toy", name: "Building Blocks", sub: false, level: null, rate: 350, img: "/blocks.png" },
      { category: "toy", name: "Remote Car", sub: false, level: null, rate: 1200, img: "/car.png" },
    ],
  },
  {
    id: 11,
    shop: "Ink & Paper Co",
    logo: "https://images.jumpseller.com/store/paper-co/store/logo/Logo_pie_de_pagina75.png?1722624178",
    contact: 9678901234,
    product: [
      { category: "stationery", name: "Stapler", sub: false, level: null, rate: 150, img: "/stapler.png" },
      { category: "stationery", name: "Glue Stick", sub: false, level: null, rate: 40, img: "/glue.png" },
      { category: "Ball Pen Pack", name: "Ball Pen Pack", sub: false, level: null, rate: 50, img: "/pen.png" }, // repeated
    ],
  },
  {
    id: 12,
    shop: "Paper Wonders",
    logo: "https://tse1.mm.bing.net/th/id/OIP.gYKesHv8PnB2jdvNSmFBHgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9789012345,
    product: [
      { category: "neet", name: "NEET Complete", sub: true, level: 900, rate: 450, img: "/neet3.png" },
      { category: "tnpsc", name: "TNPSC Expert", sub: true, level: 700, rate: 350, img: "/tnpsc2.png" },
    ],
  },
  {
    id: 13,
    shop: "Apex Tech",
    logo: "https://files.clearlydev.com/site-assets/2024/09/1725173378_205399123_ApexTech-New_166d40e8236fd1.png",
    contact: 9890123456,
    product: [
      { category: "gadgets", name: "USB Drive 32GB", sub: false, level: null, rate: 500, img: "/usb.png" },
      { category: "gadgets", name: "Wireless Mouse", sub: false, level: null, rate: 800, img: "/mouse.png" },
    ],
  },
  {
    id: 14,
    shop: "Toy Box",
    logo: "https://i.pinimg.com/originals/4e/f7/bc/4ef7bcae3515ae56fcc5bc2b19f4c27e.jpg",
    contact: 9901234567,
    product: [
      { category: "kids", name: "Puzzle Game", sub: false, level: null, rate: 250, img: "/puzzle.png" },
      { category: "toy", name: "Soft Toy", sub: false, level: 500, rate: 400, img: "/softtoy.png" },
    ],
  },
  {
    id: 15,
    shop: "Writing Room",
    logo: "https://tse1.mm.bing.net/th/id/OIP.49mFgvqDv4JafZ0WyM17CQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    contact: 9012345678,
    product: [
      { category: "stationery", name: "Fountain Pen", sub: false, level: null, rate: 300, img: "/fountainpen.png" },
      { category: "stationery", name: "Notebook Large", sub: false, level: null, rate: 150, img: "/notebook.png" }, // repeated
    ],
  },
  {
    id: 16,
    shop: "Tech Hub",
    logo: "https://r2.erweima.ai/imgcompressed/compressed_8c828694f9e005285f99fc32006cbe70.webp",
    contact: 9123456780,
    product: [
      { category: "gadgets", name: "Bluetooth Speaker", sub: false, level: null, rate: 1500, img: "/speaker.png" },
      { category: "gadgets", name: "Power Bank", sub: false, level: null, rate: 1200, img: "/powerbank.png" },
    ],
  },
  {
    id: 17,
    shop: "Dreamy Paper",
    logo: "https://as1.ftcdn.net/v2/jpg/05/14/59/08/1000_F_514590880_PNN3VVkojrWc3LIfwmERV0uUQgswtGzy.jpg",
    contact: 9234567891,
    product: [
      { category: "stationery", name: "Sketch Pens", sub: false, level: null, rate: 100, img: "/sketchpens.png" },
      { category: "stationery", name: "Erasable Pens", sub: false, level: null, rate: 60, img: "/erasablepens.png" },
    ],
  },
  {
    id: 18,
    shop: "Learning Kiddos",
    logo: "https://img.freepik.com/premium-vector/kiddos-wordmark-logo_400562-160.jpg",
    contact: 9345678902,
    product: [
      { category: "kids", name: "Flash Cards", sub: false, level: null, rate: 90, img: "/flashcards.png" },
      { category: "kids", name: "Learning Board", sub: false, level: null, rate: 200, img: "/learningboard.png" },
    ],
  },
  {
    id: 19,
    shop: "Page Turner",
    logo: "https://cdn.rundlemall.com/resized/images/stores/D/derrimut-247-gym/1326929/PageTurner_31d171fedb0dc81705e5ad0fa5aada05_16eaecccc06d331a6216e07cdadc796d.png",
    contact: 9567890124,
    product: [
      { category: "neet", name: "NEET Practice Set", sub: true, level: 700, rate: 400, img: "/neet2.png" },
      { category: "tnpsc", name: "TNPSC Notes", sub: true, level: 300, rate: 150, img: "/tnpsc1.png" }, // repeated
    ],
  },
  {
    id: 20,
    shop: "Fun Shine Toys",
    logo: "https://images-platform.99static.com/3-Gw3-XKAjke2wz61jujQkx8dUs=/378x266:1622x1510/fit-in/99designs-contests-attachments/138/138432/attachment_138432570",
    contact: 9567890124,
    product: [
      { category: "toy", name: "RC Helicopter", sub: false, level: null, rate: 2000, img: "/helicopter.png" },
      { category: "toy", name: "Action Figure", sub: false, level: null, rate: 500, img: "/actionfigure.png" },
    ],
  },
];



export default dailyCollections;
