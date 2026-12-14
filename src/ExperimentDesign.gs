/**
 * ==========================================================
 * PesquisaMercadoForms
 * ExperimentDesign.gs
 * ----------------------------------------------------------
 * Definição estrutural de experimentos.
 * ==========================================================
 */


var ExperimentDesign = {


  /**
   * Cria um desenho experimental.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      hypothesis:
        data.hypothesis || "",

      objective:
        data.objective || "",

      audience:
        data.audience || "",

      variables:
        data.variables || [],

      metrics:
        data.metrics || [],

      durationDays:
        data.durationDays || 0,

      createdAt:
        new Date()

    };


  },


  /**
   * Adiciona variável.
   */
  addVariable: function(design, variable) {


    design.variables.push(
      variable
    );


    return design;


  },


  /**
   * Adiciona métrica.
   */
  addMetric: function(design, metric) {


    design.metrics.push(
      metric
    );


    return design;


  }


};
