/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * SignalDetector.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence
 * Signal Detector
 * ==========================================================
 */

var SignalDetector = {


  /**
   * Cria detector de sinais.
   */
  create: function(data) {


    return EntityFactory.create(
      "SIGNAL_DETECTOR",
      {

        inputs:
          data.inputs || [],


        signals:
          [],


        confidence:
          0,


        status:
          "CREATED"

      }
    );


  },


  /**
   * Detecta sinais.
   */
  analyze: function(entity) {


    entity.data.signals =
      entity.data.inputs.map(function(input) {

        return {

          type:
            "STRATEGIC_SIGNAL",

          value:
            input

        };

      });


    entity.data.confidence =
      entity.data.signals.length * 10;


    entity.data.status =
      "DETECTED";


    entity.updatedAt =
      new Date();


    return entity;


  },


  /**
   * Adiciona entrada.
   */
  addInput: function(entity, input) {


    entity.data.inputs.push(
      input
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


      signals:
        entity.data.signals.length,


      confidence:
        entity.data.confidence


    };


  }


};
