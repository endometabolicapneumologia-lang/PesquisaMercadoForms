/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * LearningLoop.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence
 * Learning Loop
 * ==========================================================
 */

var LearningLoop = {


  /**
   * Cria ciclo de aprendizado.
   */
  create: function(data) {


    return EntityFactory.create(
      "LEARNING_LOOP",
      {

        decisions:
          data.decisions || [],


        outcomes:
          [],


        learningScore:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Analisa resultados.
   */
  analyze: function(entity) {


    entity.data.learningScore =
      entity.data.outcomes.length * 20;


    entity.data.status =
      "LEARNED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona resultado.
   */
  addOutcome: function(entity, outcome) {


    entity.data.outcomes.push(
      outcome
    );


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


      outcomes:
        entity.data.outcomes.length,


      learningScore:
        entity.data.learningScore


    };


  }


};
