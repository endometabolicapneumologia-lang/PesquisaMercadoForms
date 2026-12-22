/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * AutonomousPlatformEngine.gs
 *
 * Version: 3.0.0
 *
 * Autonomous AI Platform
 * Platform Engine
 * ==========================================================
 */

var AutonomousPlatformEngine = {

  /**
   * Cria a plataforma.
   */
  create: function(data) {

    return EntityFactory.create(
      "AUTONOMOUS_PLATFORM_ENGINE",
      {

        modules:
          data.modules || [],

        executions:
          [],

        status:
          "CREATED"

      }
    );

  },

  /**
   * Registra um módulo.
   */
  registerModule: function(entity, moduleName) {

    entity.data.modules.push(moduleName);

    entity.updatedAt =
      new Date();

    return entity;

  },

  /**
   * Executa a plataforma.
   */
  execute: function(entity, execution) {

    entity.data.executions.push({

      value:
        execution,

      timestamp:
        new Date()

    });

    entity.data.status =
      "RUNNING";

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

      modules:
        entity.data.modules.length,

      executions:
        entity.data.executions.length

    };

  }

};
