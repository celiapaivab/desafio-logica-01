function calcularDesconto(valorCompra, desconto) {
  const valorComDesconto = valorCompra * (1-desconto/100)
  return valorComDesconto
};

module.exports = {
  calcularDesconto
};