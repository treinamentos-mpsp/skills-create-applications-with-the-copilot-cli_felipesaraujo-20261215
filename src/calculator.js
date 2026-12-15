#!/usr/bin/env node
/**
 * Calculadora CLI
 *
 * Operações suportadas:
 *   add (+)       - adição
 *   subtract (-)  - subtração
 *   multiply (*)  - multiplicação
 *   divide (/)    - divisão (erro em caso de divisão por zero)
 *
 * Funções adicionais (disponíveis via módulo; ainda não na CLI):
 *   modulo        - resto da divisão (erro em caso de módulo por zero)
 *   power         - potenciação (base elevada a exponent)
 *   squareRoot    - raiz quadrada (erro para números negativos)
 *
 * Uso: node src/calculator.js <operação> <a> <b>
 * Ex.: node src/calculator.js add 2 3
 */

/** Adição: retorna a + b. */
function addition(a, b) {
  return a + b;
}

/** Subtração: retorna a - b. */
function subtraction(a, b) {
  return a - b;
}

/** Multiplicação: retorna a * b. */
function multiplication(a, b) {
  return a * b;
}

/** Divisão: retorna a / b; lança erro se b for zero. */
function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

/** Módulo: retorna o resto da divisão de a por b; lança erro se b for zero. */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

/** Potenciação: retorna base elevada a exponent. */
function power(base, exponent) {
  return base ** exponent;
}

/** Raiz quadrada: retorna a raiz quadrada de n; lança erro se n for negativo. */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition, '+': addition,
  subtract: subtraction, '-': subtraction,
  multiply: multiplication, '*': multiplication,
  divide: division, '/': division,
};

function main(argv) {
  const [op, rawA, rawB] = argv;
  const fn = operations[op];

  if (!fn || argv.length !== 3) {
    console.error('Uso: node calculator.js <add|subtract|multiply|divide> <a> <b>');
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = {
  addition, subtraction, multiplication, division,
  modulo, power, squareRoot,
};
