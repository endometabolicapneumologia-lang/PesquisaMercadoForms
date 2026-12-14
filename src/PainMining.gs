/**
 * ==========================================================
 * PesquisaMercadoForms
 * PainMining.gs
 * ----------------------------------------------------------
 * Identificação e priorização de dores recorrentes.
 * ==========================================================
 */

var PainMining = {

  /**
   * Conta a frequência das dores.
   */
  count: function(responses) {

    var pains = {};

    responses.forEach(function(item) {

      if (!item) return;

      var key = String(item).trim();

      if (!pains[key]) {
        pains[key] = 0;
      }

      pains[key]++;

    });

    return pains;

  },

  /**
   * Ordena as dores por frequência.
   */
  ranking: function(pains) {

    return Object.keys(pains)
      .map(function(key) {
        return {
          pain: key,
          frequency: pains[key]
        };
      })
      .sort(function(a, b) {
        return b.frequency - a.frequency;
      });

  }

};
