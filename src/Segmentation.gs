/**
 * ==========================================================
 * PesquisaMercadoForms
 * Segmentation.gs
 * ----------------------------------------------------------
 * Responsável pela segmentação dos respondentes.
 * ==========================================================
 */

var Segmentation = {

  /**
   * Agrupa registros por um campo.
   */
  groupBy: function(records, field) {

    var groups = {};

    records.forEach(function(record) {

      var key = record[field] || "UNKNOWN";

      if (!groups[key]) {
        groups[key] = [];
      }

      groups[key].push(record);

    });

    return groups;

  },

  /**
   * Retorna estatísticas por segmento.
   */
  summary: function(groups) {

    var result = [];

    Object.keys(groups).forEach(function(key) {

      result.push({
        segment: key,
        total: groups[key].length
      });

    });

    return result;

  }

};
