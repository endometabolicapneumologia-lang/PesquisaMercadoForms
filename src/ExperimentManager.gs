/**
 * ==========================================================
 * PesquisaMercadoForms
 * ExperimentManager.gs
 * ----------------------------------------------------------
 * Gerenciamento do ciclo de vida de experimentos.
 * ==========================================================
 */


var ExperimentManager = {


  /**
   * Cria um novo experimento.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      name:
        data.name || "",

      hypothesis:
        data.hypothesis || "",

      objective:
        data.objective || "",

      audience:
        data.audience || "",

      status:
        "DRAFT",

      createdAt:
        new Date()

    };


  },


  /**
   * Inicia experimento.
   */
  start: function(experiment) {


    experiment.status =
      "RUNNING";


    experiment.startedAt =
      new Date();


    return experiment;


  },


  /**
   * Finaliza experimento.
   */
  complete: function(experiment) {


    experiment.status =
      "COMPLETED";


    experiment.completedAt =
      new Date();


    return experiment;


  },


  /**
   * Marca experimento analisado.
   */
  analyze: function(experiment) {


    experiment.status =
      "ANALYZED";


    experiment.analyzedAt =
      new Date();


    return experiment;


  }


};
