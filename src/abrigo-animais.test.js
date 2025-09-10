import { AbrigoAnimais } from './abrigo-animais';

describe('Abrigo de Animais', () => {
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO',
      'RATO,BOLA',
      'Lulu'
    );
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,OSSINHO',
      'RATO,BOLA',
      'Rex'
    );

    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO',
      'RATO,BOLA',
      'Rex,Rex'
    );

    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'CAIXA,RATO,CAIXA',
      'RATO,BOLA',
      'Rex'
    );

    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,NOVELO',
      'Rex,Fofo'
    );
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER',
      'Mimi,Fofo,Rex,Bola'
    );

    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve permitir mais de uma adoção por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER,CAIXA,NOVELO',
      'LASER',
      'Mimi,Bola'
    );

    expect(resultado.lista[0]).toBe('Bola - pessoa 1');
    expect(resultado.lista[1]).toBe('Mimi - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para o jabuti', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA, LASER, SKATE, RATO',
      'CAIXA, NOVELO',
      'Mimi, Loco'
    );

    expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    expect(resultado.lista[1]).toBe('Mimi - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar outro animal se for gato e tiver brinquedo conflitante', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO, BOLA, LASER',
      'SKATE, RATO',
      'Rex, Mimi'
    );

    expect(resultado.lista[0]).toBe('Mimi - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve limitar três adoçoes por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'LASER, RATO, BOLA, CAIXA, SKATE, NOVELO',
      'BOLA, LASER',
      'Rex, Bebe, Loco, Mimi, Bola'
    );

    expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
    expect(resultado.lista[1]).toBe('Bola - abrigo');
    expect(resultado.lista[2]).toBe('Loco - pessoa 1');
    expect(resultado.lista[3]).toBe('Mimi - pessoa 2');
    expect(resultado.lista[4]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(5);
    expect(resultado.erro).toBeFalsy();
  });
});
