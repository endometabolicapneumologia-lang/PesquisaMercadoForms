/**
 * ==========================================================
 * PesquisaMercadoForms
 * Insights.gs
 * ----------------------------------------------------------
 * Organização e armazenamento de insights gerados pela IA.
 * ==========================================================
 */


var Insights = {


  /**
   * Cria um insight estruturado.
   */
  create: function(data) {


    return {

      category:
        data.category || "GENERAL",

      title:
        data.title || "",

      description:
        data.description || "",

      priority:
        data.priority || "MEDIUM",

      createdAt:
        new Date()

    };


  },


  /**
   * Agrupa insights por categoria.
   */
  groupByCategory: function(insights) {


    var grouped = {};


    insights.forEach(function(insight) {


      var category =
        insight.category;


      if (!grouped[category]) {

        grouped[category] = [];

      }


      grouped[category].push(
        insight
      );


    });


    return grouped;


  }


};
