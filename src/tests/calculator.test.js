const { spawnSync } = require('child_process');
const path = require('path');
const {
  addition, subtraction, multiplication, division,
  modulo, power, squareRoot,
} = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('addition', () => {
  test.each([
    [2, 3, 5],
    [-2, -3, -5],
    [-5, 5, 0],
    [0, 0, 0],
    [1.5, 2.25, 3.75],
  ])('%p + %p = %p', (a, b, expected) => {
    expect(addition(a, b)).toBe(expected);
  });

  test('lida com ponto flutuante', () => {
    expect(addition(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtraction', () => {
  test.each([
    [10, 4, 6],
    [4, 10, -6],
    [-3, -3, 0],
    [5, 0, 5],
    [0.5, 0.25, 0.25],
  ])('%p - %p = %p', (a, b, expected) => {
    expect(subtraction(a, b)).toBe(expected);
  });
});

describe('multiplication', () => {
  test.each([
    [45, 2, 90],
    [-3, 4, -12],
    [-3, -4, 12],
    [7, 0, 0],
    [1.5, 2, 3],
  ])('%p * %p = %p', (a, b, expected) => {
    expect(multiplication(a, b)).toBe(expected);
  });
});

describe('division', () => {
  test.each([
    [20, 5, 4],
    [-10, 2, -5],
    [-10, -2, 5],
    [0, 5, 0],
    [1, 4, 0.25],
  ])('%p / %p = %p', (a, b, expected) => {
    expect(division(a, b)).toBe(expected);
  });

  test('divisão por zero lança erro', () => {
    expect(() => division(5, 0)).toThrow('Divisão por zero não é permitida.');
    expect(() => division(0, 0)).toThrow();
  });
});

describe('modulo', () => {
  test.each([
    [5, 2, 1],
    [10, 5, 0],
    [2, 5, 2],
    [-5, 2, -1],
    [5, -2, 1],
    [5.5, 2, 1.5],
    [0, 3, 0],
  ])('%p %% %p = %p', (a, b, expected) => {
    expect(modulo(a, b)).toBe(expected);
  });

  test('módulo por zero lança erro', () => {
    expect(() => modulo(5, 0)).toThrow('Módulo por zero não é permitido.');
    expect(() => modulo(0, 0)).toThrow();
  });
});

describe('power', () => {
  test.each([
    [2, 3, 8],
    [5, 0, 1],
    [0, 0, 1],
    [7, 1, 7],
    [-2, 3, -8],
    [-2, 2, 4],
    [2, -2, 0.25],
    [4, 0.5, 2],
  ])('%p ^ %p = %p', (base, exponent, expected) => {
    expect(power(base, exponent)).toBe(expected);
  });

  test('base zero com expoente negativo resulta em Infinity', () => {
    expect(power(0, -1)).toBe(Infinity);
  });
});

describe('squareRoot', () => {
  test.each([
    [16, 4],
    [0, 0],
    [1, 1],
    [2.25, 1.5],
    [1e10, 1e5],
  ])('√%p = %p', (n, expected) => {
    expect(squareRoot(n)).toBe(expected);
  });

  test('resultado irracional', () => {
    expect(squareRoot(2)).toBeCloseTo(1.41421356);
  });

  test('número negativo lança erro', () => {
    expect(() => squareRoot(-1)).toThrow('Raiz quadrada de número negativo não é permitida.');
    expect(() => squareRoot(-0.0001)).toThrow();
  });
});

describe('CLI', () => {
  test.each([
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['+', '2', '3'], '5'],
    [['/', '20', '5'], '4'],
  ])('%p imprime %p', (args, expected) => {
    const r = run(...args);
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe(expected);
  });

  test('divisão por zero retorna erro', () => {
    const r = run('divide', '5', '0');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('Divisão por zero');
  });

  test('operandos inválidos retornam erro', () => {
    const r = run('add', 'a', '3');
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('números válidos');
  });

  test('operação desconhecida ou argumentos faltando mostram uso', () => {
    expect(run('power', '2', '3').status).toBe(1);
    expect(run('add', '2').stderr).toContain('Uso:');
  });
});
