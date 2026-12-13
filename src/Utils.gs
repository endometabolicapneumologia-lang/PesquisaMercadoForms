/**
 * ==========================================================
 * PesquisaMercadoForms
 * Utils.gs
 * ----------------------------------------------------------
 * Funções utilitárias gerais do sistema.
 * ==========================================================
 */


var Utils = {


  /**
   * Gera um identificador único.
   */
  generateId: function() {

    return Utilities.getUuid();

  },


  /**
   * Retorna data atual.
   */
  now: function() {

    return new Date();

  },


  /**
   * Formata data.
   */
  formatDate: function(date) {


    return Utilities.formatDate(
      date,
      Session.getScriptTimeZone(),
      "yyyy-MM-dd HH:mm:ss"
    );


  },


  /**
   * Converte objeto para JSON.
   */
  toJson: function(object) {


    return JSON.stringify(
      object
    );


  },


  /**
   * Converte JSON para objeto.
   */
  fromJson: function(json) {


    return JSON.parse(
      json
    );


  },


  /**
   * Verifica se um valor está vazio.
   */
  isEmpty: function(value) {


    return (
      value === null ||
      value === undefined ||
      value === ""
    );


  }


};
