// Produtos e ofertas da campanha Verão Big Box. Stories, posts, carrossel e tabloide leem daqui:
// trocar um preço ou a semana muda todas as peças. Produtos e preços são ilustrativos (apresentação).
// un: 'kg' → a boia diz "o quilo" (det fica vazio); senão a boia diz "cada" e det traz a embalagem.
export const produtos = {
  melancia: { nome: 'Melancia', det: '', un: 'kg', img: 'melancia' },
  abacaxi: { nome: 'Abacaxi pérola', det: 'unidade', img: 'abacaxi' },
  manga: { nome: 'Manga palmer', det: '', un: 'kg', img: 'manga' },
  coco: { nome: 'Coco verde', det: 'unidade', img: 'coco' },
  contrafile: { nome: 'Contrafilé em bifes', det: '', un: 'kg', img: 'contrafile' },
  linguica: { nome: 'Linguiça toscana', det: '', un: 'kg', img: 'linguica' },
  coalho: { nome: 'Queijo coalho no espeto', det: 'pacote com 5', img: 'queijo-coalho' },
  carvao: { nome: 'Carvão vegetal', det: 'saco 3 kg', img: 'carvao' },
  gelo: { nome: 'Gelo em cubos', det: 'saco 5 kg', img: 'gelo' },
  cerveja: { nome: 'Cerveja pilsen', det: 'lata 350 ml', img: 'cerveja', alcool: true },
  refri: { nome: 'Refrigerante guaraná', det: 'garrafa 2 litros', img: 'refrigerante' },
  sorvete: { nome: 'Sorvete napolitano', det: 'pote 1,5 litro', img: 'sorvete' },
  picole: { nome: 'Picolé de frutas', det: 'unidade', img: 'picole' },
  protetor: { nome: 'Protetor solar FPS 50', det: 'frasco 200 ml', img: 'protetor' },
};

// cada oferta: p = produto, preco, de = preço anterior (opcional), meu = exclusivo para clientes Meu Big Box
export const semanas = [
  { id: 1, nome: 'Semana 1', datas: '05 a 11/01/2027', ofertas: [
    { p: 'melancia', meu: true },
    { p: 'contrafile' },
    { p: 'linguica' },
    { p: 'carvao', meu: true },
    { p: 'cerveja' },
    { p: 'gelo' },
    { p: 'sorvete', meu: true },
    { p: 'picole' },
    { p: 'coco' },
    { p: 'protetor' },
  ] },
  { id: 2, nome: 'Semana 2', datas: '12 a 18/01/2027', ofertas: [
    { p: 'abacaxi', meu: true },
    { p: 'manga' },
    { p: 'coalho' },
    { p: 'contrafile' },
    { p: 'refri', meu: true },
    { p: 'cerveja' },
    { p: 'gelo', meu: true },
    { p: 'sorvete' },
    { p: 'melancia' },
    { p: 'protetor' },
  ] },
  { id: 3, nome: 'Semana 3', datas: '19 a 25/01/2027', ofertas: [
    { p: 'coco', meu: true },
    { p: 'picole' },
    { p: 'linguica', meu: true },
    { p: 'coalho' },
    { p: 'carvao' },
    { p: 'refri' },
    { p: 'manga', meu: true },
    { p: 'abacaxi' },
    { p: 'cerveja' },
    { p: 'sorvete' },
  ] },
];

export const legal = s => `*Imagens meramente ilustrativas. Ofertas válidas para todas as lojas Big Box, de ${s.datas}, ou enquanto durarem os estoques.`;
export const alcool = 'Beba com moderação. Venda proibida para menores de 18 anos.';
