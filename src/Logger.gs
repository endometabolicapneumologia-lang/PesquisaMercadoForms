/**
 * ==========================================================
 * PesquisaMercadoForms
 * Logger.gs
 * ----------------------------------------------------------
 * Serviço centralizado de logs.
 * ==========================================================
 */


var AppLogger = {


  /**
   * Log de debug.
   */
  debug: function(message, data) {

    this.write(
      LOG_LEVEL.DEBUG,
      message,
      data
    );

  },


  /**
   * Log informativo.
   */
  info: function(message, data) {

    this.write(
      LOG_LEVEL.INFO,
      message,
      data
    );

  },


  /**
   * Log de alerta.
   */
  warn: function(message, data) {

    this.write(
      LOG_LEVEL.WARN,
      message,
      data
    );

  },


  /**
   * Log de erro.
   */
  error: function(message, data) {

    this.write(
      LOG_LEVEL.ERROR,
      message,
      data
    );

  },


  /**
   * Método interno de escrita.
   */
  write: function(level, message, data) {


    var log = {

      level: level,

      message: message,

      timestamp:
        new Date().toISOString()

    };


    if (data !== undefined) {

      log.data = data;

    }


    Logger.log(
      JSON.stringify(log)
    );


  }


};
