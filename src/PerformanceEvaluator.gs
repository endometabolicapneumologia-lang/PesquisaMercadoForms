/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * PerformanceEvaluator.gs
 *
 * Version: 2.9.0
 *
 * Autonomous Agent Learning
 * Performance Evaluation
 * ==========================================================
 */

var PerformanceEvaluator = {


  /**
   * Cria avaliador.
   */
  create: function(data) {


    return EntityFactory.create(
      "PERFORMANCE_EVALUATOR",
      {

        evaluations:
          data.evaluations || [],


        scores:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona avaliação.
   */
  addEvaluation: function(entity, evaluation) {


    entity.data.evaluations.push({

      value:
        evaluation,


      timestamp:
        new Date()

    });


    entity.data.status =
      "EVALUATION_ADDED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Calcula score.
   */
  calculateScore: function(entity) {


    var total =
      entity.data.evaluations.length;


    var score =
      total > 0
        ? total * 10
        : 0;


    entity.data.scores.push({

      value:
        score,


      timestamp:
        new Date()

    });


    entity.data.status =
      "SCORED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Resumo.
   */
  summarize: function(entity) {


    return {


      id:
        entity.id,


      type:
        entity.type,


      status:
        entity.data.status,


      evaluations:
        entity.data.evaluations.length,


      scores:
        entity.data.scores.length


    };


  }


};
