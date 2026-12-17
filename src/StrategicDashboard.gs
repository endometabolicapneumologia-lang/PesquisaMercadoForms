/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * StrategicDashboard.gs
 *
 * Version: 2.3.0
 *
 * Strategic Product Intelligence Dashboard
 * ==========================================================
 */


var StrategicDashboard = {


  /**
   * Cria dashboard estratégico.
   */
  create: function(data) {


    return {

      id:
        Utilities.getUuid(),

      type:
        "STRATEGIC_DASHBOARD",


      strategicIntelligence:
        data.strategicIntelligence || null,


      strategy:
        data.strategy || null,


      roadmap:
        data.roadmap || null,


      decisions:
        data.decisions || [],


      createdAt:
        new Date()

    };


  },


  /**
   * Gera visão estratégica.
   */
  generate: function(dashboard) {


    return {


      summary:
        this.generateSummary(
          dashboard
        ),


      priorities:
        this.extractPriorities(
          dashboard
        ),


      decisions:
        this.extractDecisions(
          dashboard
        )


    };


  },


  /**
   * Gera resumo executivo.
   */
  generateSummary: function(dashboard) {


    return {


      strategicScore:
        dashboard.strategicIntelligence
          ? dashboard.strategicIntelligence.strategicScore
          : 0,


      initiatives:
        dashboard.strategy
          ? dashboard.strategy.initiatives.length
          : 0,


      roadmapItems:
        dashboard.roadmap
          ? dashboard.roadmap.roadmapItems.length
          : 0,


      decisions:
        dashboard.decisions.length


    };


  },


  /**
   * Extrai prioridades.
   */
  extractPriorities: function(dashboard) {


    if (
      !dashboard.strategy
    ) {

      return [];

    }


    return dashboard.strategy.initiatives.map(
      function(item) {


        return {

          title:
            item.title,


          priority:
            item.priority,


          impact:
            item.impact


        };


      }
    );


  },


  /**
   * Extrai decisões.
   */
  extractDecisions: function(dashboard) {


    return dashboard.decisions.map(
      function(item) {


        return {


          decision:
            item.strategicDecision,


          confidence:
            item.confidence


        };


      }
    );


  },


  /**
   * Retorna resumo.
   */
  summarize: function(dashboard) {


    return {


      type:
        dashboard.type,


      initiatives:
        dashboard.strategy
          ? dashboard.strategy.initiatives.length
          : 0,


      roadmapItems:
        dashboard.roadmap
          ? dashboard.roadmap.roadmapItems.length
          : 0,


      decisions:
        dashboard.decisions.length


    };


  }


};
