/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerProfile.gs
 *
 * Version: 3.2.0
 *
 * Commercial MVP
 * Customer Profile
 * ==========================================================
 */

var CustomerProfile = {

  /**
   * Cria perfil do cliente.
   */
  create: function(data) {

    return EntityFactory.create(
      "CUSTOMER_PROFILE",
      {

        user:
          data.user || "",

        segment:
          data.segment || "",

        goals:
          data.goals || [],

        stage:
          "ONBOARDING",

        status:
          "ACTIVE"

      }
    );

  },


  /**
   * Atualiza estágio do cliente.
   */
  updateStage: function(entity, stage) {

    entity.data.stage =
      stage;

    entity.updatedAt =
      new Date();

    return entity;

  },


  /**
   * Adiciona objetivo.
   */
  addGoal: function(entity, goal) {

    entity.data.goals.push(
      goal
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

      user:
        entity.data.user,

      segment:
        entity.data.segment,

      goals:
        entity.data.goals.length,

      stage:
        entity.data.stage,

      status:
        entity.data.status

    };

  }

};
