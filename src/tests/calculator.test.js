const { spawnSync } = require('child_process');
const path = require('path');
const { add, subtract, multiply, divide } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const run = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('add', () => {
  test.each([
    [2, 3, 5],
    [-2, -3, -5],
    [-5, 5, 0],
    [0, 0, 0],
    [1.5, 2.25, 3.75],
  ])('%p + %p = %p', (a, b, expected) => {
    expect(add(a, b)).toBe(expected);
  });

  test('lida com ponto flutuante', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtract', () => {
  test.each([
    [10, 4, 6],
    [4, 10, -6],
    [-3, -3, 0],
    [5, 0, 5],
    [0.5, 0.25, 0.25],
  ])('%p - %p = %p', (a, b, expected) => {
    expect(subtract(a, b)).toBe(expected);
  });
});

describe('multiply', () => {
  test.each([
    [45, 2, 90],
    [-3, 4, -12],
    [-3, -4, 12],
    [7, 0, 0],
    [1.5, 2, 3],
  ])('%p * %p = %p', (a, b, expected) => {
    expect(multiply(a, b)).toBe(expected);
  });
});

describe('divide', () => {
  test.each([
    [20, 5, 4],
    [-10, 2, -5],
    [-10, -2, 5],
    [0, 5, 0],
    [1, 4, 0.25],
  ])('%p / %p = %p', (a, b, expected) => {
    expect(divide(a, b)).toBe(expected);
  });

  test('divisão por zero lança erro', () => {
    expect(() => divide(5, 0)).toThrow('Divisão por zero não é permitida.');
    expect(() => divide(0, 0)).toThrow();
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
