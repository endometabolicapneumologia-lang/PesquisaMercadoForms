/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * FeedbackLoop.gs
 *
 * Version: 2.9.0
 *
 * Autonomous Agent Learning
 * Feedback Loop
 * ==========================================================
 */

var FeedbackLoop = {


  /**
   * Cria ciclo de feedback.
   */
  create: function(data) {


    return EntityFactory.create(
      "FEEDBACK_LOOP",
      {

        feedbacks:
          data.feedbacks || [],


        evaluations:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Adiciona feedback.
   */
  addFeedback: function(entity, feedback) {


    entity.data.feedbacks.push({

      value:
        feedback,


      timestamp:
        new Date()

    });


    entity.data.status =
      "FEEDBACK_ADDED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Avalia resultado.
   */
  evaluate: function(entity, evaluation) {


    entity.data.evaluations.push({

      value:
        evaluation,


      timestamp:
        new Date()

    });


    entity.data.status =
      "EVALUATED";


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


      feedbacks:
        entity.data.feedbacks.length,


      evaluations:
        entity.data.evaluations.length


    };


  }


};
