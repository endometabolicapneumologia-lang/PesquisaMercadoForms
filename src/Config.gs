/**
 * ==========================================================
 * PesquisaMercadoForms
 * Config.gs
 * ----------------------------------------------------------
 * Gerenciamento centralizado de configurações.
 * ==========================================================
 */


var Config = {


  /**
   * Salva uma configuração.
   */
  set: function(key, value) {


    PropertiesService
      .getScriptProperties()
      .setProperty(
        key,
        String(value)
      );


  },


  /**
   * Recupera uma configuração.
   */
  get: function(key) {


    return PropertiesService
      .getScriptProperties()
      .getProperty(
        key
      );


  },


  /**
   * Remove uma configuração.
   */
  remove: function(key) {


    PropertiesService
      .getScriptProperties()
      .deleteProperty(
        key
      );


  },


  /**
   * Verifica se uma configuração existe.
   */
  exists: function(key) {


    return (
      this.get(key) !== null
    );


  },


  /**
   * Retorna todas as configurações.
   */
  getAll: function() {


    return PropertiesService
      .getScriptProperties()
      .getProperties();


  }


};
