/**
 * ==========================================================
 * PesquisaMercadoForms
 * RoadmapEngine.gs
 * ----------------------------------------------------------
 * Organiza funcionalidades priorizadas em um roadmap.
 *
 * Utiliza EntityFactory para padronização das entidades.
 * ==========================================================
 */

var RoadmapEngine = {


  /**
   * Cria um roadmap.
   */
  create: function(data) {

    return EntityFactory.create(
      "ROADMAP",
      {

        name:
          data.name || "",

        objective:
          data.objective || "",

        now: [],

        next: [],

        later: [],

        source:
          "PRODUCT_INTELLIGENCE"

      }
    );

  },


  /**
   * Adiciona uma funcionalidade
   * em uma fase do roadmap.
   */
  addFeature: function(roadmap, feature, phase) {

    var data = roadmap.data;

    phase =
      (phase || "").toUpperCase();


    switch (phase) {

      case "NOW":

        data.now.push(feature);

        break;


      case "NEXT":

        data.next.push(feature);

        break;


      case "LATER":

        data.later.push(feature);

        break;


      default:

        throw new Error(
          "Fase inválida: " + phase
        );

    }


    roadmap.updatedAt = new Date();


    return roadmap;

  },


  /**
   * Gera roadmap automaticamente
   * baseado na prioridade.
   */
  generate: function(features) {


    var roadmap = this.create({

      name:
        "Roadmap Automático",

      objective:
        "Roadmap gerado pelo Product Intelligence"

    });


    features.sort(function(a, b) {

      return b.data.priority -
             a.data.priority;

    });


    for (
      var i = 0;
      i < features.length;
      i++
    ) {


      if (i < 3) {

        roadmap.data.now.push(
          features[i]
        );


      } else if (i < 6) {

        roadmap.data.next.push(
          features[i]
        );


      } else {

        roadmap.data.later.push(
          features[i]
        );

      }

    }


    roadmap.updatedAt = new Date();


    return roadmap;

  },


  /**
   * Retorna resumo do roadmap.
   */
  summarize: function(roadmap) {

    return {

      id:
        roadmap.id,

      type:
        roadmap.type,

      name:
        roadmap.data.name,

      now:
        roadmap.data.now.length,

      next:
        roadmap.data.next.length,

      later:
        roadmap.data.later.length,

      status:
        roadmap.status,

      version:
        roadmap.version

    };

  }


};
