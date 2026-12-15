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
 * Uso: node src/calculator.js <operação> <a> <b>
 * Ex.: node src/calculator.js add 2 3
 */

/** Adição: retorna a + b. */
function add(a, b) {
  return a + b;
}

/** Subtração: retorna a - b. */
function subtract(a, b) {
  return a - b;
}

/** Multiplicação: retorna a * b. */
function multiply(a, b) {
  return a * b;
}

/** Divisão: retorna a / b; lança erro se b for zero. */
function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply,
  divide, '/': divide,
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

module.exports = { add, subtract, multiply, divide };
