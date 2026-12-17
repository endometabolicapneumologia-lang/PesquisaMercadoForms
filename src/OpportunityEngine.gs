/**
 * ==========================================================
 * PesquisaMercadoForms
 * OpportunityEngine.gs
 * ----------------------------------------------------------
 * Identifica, avalia e prioriza oportunidades de produto.
 *
 * Utiliza EntityFactory para padronização das entidades.
 * ==========================================================
 */

var OpportunityEngine = {


  /**
   * Cria uma oportunidade.
   */
  create: function(data) {

    return EntityFactory.create(
      "OPPORTUNITY",
      {

        title: data.title || "",

        description: data.description || "",

        segment: data.segment || "",

        impact: data.impact || 0,

        confidence: data.confidence || 0,

        effort: data.effort || 1,

        priority: 0,

        evidence: data.evidence || [],

        source: "PRODUCT_INTELLIGENCE"

      }
    );

  },


  /**
   * Calcula prioridade da oportunidade.
   *
   * Fórmula:
   * (Impacto x Confiança) / Esforço
   */
  calculatePriority: function(opportunity) {

    var data = opportunity.data;


    if (data.effort <= 0) {

      data.priority = 0;

      return opportunity;

    }


    data.priority =
      (data.impact * data.confidence) /
      data.effort;


    opportunity.updatedAt = new Date();


    return opportunity;

  },


  /**
   * Adiciona evidência.
   */
  addEvidence: function(opportunity, evidence) {

    opportunity.data.evidence.push(evidence);

    opportunity.updatedAt = new Date();


    return opportunity;

  },


  /**
   * Ordena oportunidades por prioridade.
   */
  rank: function(opportunities) {

    return opportunities.sort(function(a, b) {

      return b.data.priority - a.data.priority;

    });

  },


  /**
   * Retorna resumo.
   */
  summarize: function(opportunity) {

    return {

      id: opportunity.id,

      type: opportunity.type,

      title: opportunity.data.title,

      priority: opportunity.data.priority,

      impact: opportunity.data.impact,

      confidence:
        opportunity.data.confidence,

      effort:
        opportunity.data.effort,

      status:
        opportunity.status,

      version:
        opportunity.version

    };

  }


};

  }

};
