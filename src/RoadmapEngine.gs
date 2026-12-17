/**
 * ==========================================================
 * PesquisaMercadoForms
 * RoadmapEngine.gs
 * ----------------------------------------------------------
 * Organiza funcionalidades priorizadas em um roadmap.
 * ==========================================================
 */

var RoadmapEngine = {

  /**
   * Cria um roadmap.
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      name: data.name || "",

      objective: data.objective || "",

      now: [],

      next: [],

      later: [],

      createdAt: new Date(),

      updatedAt: new Date()

    };

  },

  /**
   * Adiciona uma funcionalidade em uma fase.
   */
  addFeature: function(roadmap, feature, phase) {

    phase = (phase || "").toUpperCase();

    switch (phase) {

      case "NOW":
        roadmap.now.push(feature);
        break;

      case "NEXT":
        roadmap.next.push(feature);
        break;

      case "LATER":
        roadmap.later.push(feature);
        break;

      default:
        throw new Error("Fase inválida: " + phase);

    }

    roadmap.updatedAt = new Date();

    return roadmap;

  },

  /**
   * Gera automaticamente um roadmap
   * baseado na prioridade.
   */
  generate: function(features) {

    var roadmap = this.create({

      name: "Roadmap Automático",

      objective: "Roadmap gerado pelo Product Intelligence"

    });

    features.sort(function(a, b) {

      return b.priority - a.priority;

    });

    for (var i = 0; i < features.length; i++) {

      if (i < 3) {

        roadmap.now.push(features[i]);

      } else if (i < 6) {

        roadmap.next.push(features[i]);

      } else {

        roadmap.later.push(features[i]);

      }

    }

    roadmap.updatedAt = new Date();

    return roadmap;

  },

  /**
   * Retorna estatísticas.
   */
  summarize: function(roadmap) {

    return {

      id: roadmap.id,

      name: roadmap.name,

      now: roadmap.now.length,

      next: roadmap.next.length,

      later: roadmap.later.length

    };

  }

};
