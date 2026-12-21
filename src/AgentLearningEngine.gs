/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AgentLearningEngine.gs
 *
 * Version: 2.9.0
 *
 * Autonomous Agent Learning
 * Learning Engine
 * ==========================================================
 */

var AgentLearningEngine = {


  /**
   * Cria motor de aprendizado.
   */
  create: function(data) {


    return EntityFactory.create(
      "AGENT_LEARNING_ENGINE",
      {

        experiences:
          data.experiences || [],


        learnings:
          [],


        improvements:
          [],


        status:
          "CREATED"

      }
    );


  },


  /**
   * Registra experiência.
   */
  addExperience: function(entity, experience) {


    entity.data.experiences.push({

      value:
        experience,


      timestamp:
        new Date()

    });


    entity.data.status =
      "EXPERIENCE_ADDED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Gera aprendizado.
   */
  learn: function(entity, learning) {


    entity.data.learnings.push({

      value:
        learning,


      timestamp:
        new Date()

    });


    entity.data.status =
      "LEARNING_COMPLETED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Registra melhoria.
   */
  improve: function(entity, improvement) {


    entity.data.improvements.push({

      value:
        improvement,


      timestamp:
        new Date()

    });


    entity.data.status =
      "IMPROVED";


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


      experiences:
        entity.data.experiences.length,


      learnings:
        entity.data.learnings.length,


      improvements:
        entity.data.improvements.length


    };


  }


};
