import { validaLista } from './utils/validacoes';
import { ANIMAIS } from './data/animais.js';
import { BRINQUEDOS } from './data/brinquedos.js';

class AbrigoAnimais {
  constructor() {
    this.adocoes = { pessoa1: [], pessoa2: [] };
    this.limiteAdocoes = 3;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedos1 = this.tratarLista(brinquedosPessoa1);
    const brinquedos2 = this.tratarLista(brinquedosPessoa2);
    const ordem = this.tratarLista(ordemAnimais, false);

    if (!validaLista(ordem, ANIMAIS)) {
      return { erro: 'Animal inválido' };
    }
    if (
      !validaLista(brinquedos1, BRINQUEDOS) ||
      !validaLista(brinquedos2, BRINQUEDOS)
    ) {
      return { erro: 'Brinquedo inválido' };
    }

    const resultado = this.processarAdocoes(ordem, brinquedos1, brinquedos2);

    return {
      lista: resultado.sort(),
      erro: null,
    };
  }

  tratarLista(entrada, toUpperCase = true) {
    return entrada
      .split(',')
      .map((item) => (toUpperCase ? item.trim().toUpperCase() : item.trim()))
      .filter((item) => item.length > 0);
  }

  processarAdocoes(ordem, brinquedos1, brinquedos2) {
    const resultado = [];

    for (const nomeAnimal of ordem) {
      const { tipo, brinquedosFavoritos } = ANIMAIS[nomeAnimal];

      const p1PodeAdotar = this.podeAdotarAnimal(
        'pessoa1',
        tipo,
        brinquedos1,
        brinquedosFavoritos
      );
      const p2PodeAdotar = this.podeAdotarAnimal(
        'pessoa2',
        tipo,
        brinquedos2,
        brinquedosFavoritos
      );

      let adotante = 'abrigo';

      if (p1PodeAdotar && !p2PodeAdotar) {
        this.adocoes.pessoa1.push(nomeAnimal);
        adotante = 'pessoa 1';
      } else if (p2PodeAdotar && !p1PodeAdotar) {
        this.adocoes.pessoa2.push(nomeAnimal);
        adotante = 'pessoa 2';
      } // Se ambos podem adotar, então animal segue no abrigo

      resultado.push(`${nomeAnimal} - ${adotante}`);
    }

    return resultado;
  }

  podeAdotarAnimal(pessoa, tipo, brinquedosPessoa, brinquedosFavoritos) {
    if (this.adocoes[pessoa].length >= this.limiteAdocoes) {
      return false;
    }

    if (tipo === 'jabuti') {
      if (this.adocoes[pessoa].length === 0) {
        return false;
      }

      return brinquedosFavoritos.every((b) => brinquedosPessoa.includes(b));
    }

    if (tipo === 'gato') {
      const possuiBrinquedoConflitante = this.adocoes[pessoa].some(
        (animalAdotado) => {
          const brinquedosDoAnimalAdotado =
            ANIMAIS[animalAdotado].brinquedosFavoritos;
          return brinquedosDoAnimalAdotado.some((b) =>
            brinquedosFavoritos.includes(b)
          );
        }
      );

      if (possuiBrinquedoConflitante) {
        return false;
      }
    }

    return this.segueOrdemFavoritos(brinquedosPessoa, brinquedosFavoritos);
  }

  segueOrdemFavoritos(lista, favoritos) {
    let i = 0;
    for (const item of lista) {
      if (item === favoritos[i]) {
        i++;
        if (i === favoritos.length) return true;
      }
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
