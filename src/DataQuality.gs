/**
 * ==========================================================
 * PesquisaMercadoForms
 * DataQuality.gs
 * ----------------------------------------------------------
 * Camada de validação e qualidade dos dados.
 * ==========================================================
 */


var DataQuality = {


  /**
   * Valida se um valor existe.
   */
  required: function(value) {

    return value !== null &&
           value !== undefined &&
           value !== "";

  },


  /**
   * Analisa uma resposta completa.
   */
  analyzeRecord: function(record) {


    var errors = [];


    Object.keys(record).forEach(function(field) {


      if (!DataQuality.required(record[field])) {

        errors.push(
          field + " vazio"
        );

      }


    });


    var score = 100 -
      (errors.length * 10);


    if (score < 0) {

      score = 0;

    }


    return {

      score: score,

      errors: errors,

      quality:

        score >= 80
          ? "HIGH"
          : score >= 50
            ? "MEDIUM"
            : "LOW"

    };


  }


};
