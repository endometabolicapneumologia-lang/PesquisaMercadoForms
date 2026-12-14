/**
 * ==========================================================
 * PesquisaMercadoForms
 * Sanitizer.gs
 * ----------------------------------------------------------
 * Limpeza e padronização dos dados.
 * ==========================================================
 */


var Sanitizer = {


  /**
   * Remove espaços extras.
   */
  trim: function(value) {


    if (value === null ||
        value === undefined) {

      return "";

    }


    return String(value)
      .trim();


  },


  /**
   * Normaliza textos.
   */
  normalizeText: function(value) {


    return this
      .trim(value)
      .toLowerCase();


  },


  /**
   * Limpa um registro completo.
   */
  cleanRecord: function(record) {


    var cleaned = {};


    Object.keys(record)
      .forEach(function(field) {


        cleaned[field] =
          Sanitizer.trim(
            record[field]
          );


      });


    return cleaned;


  }


};
