/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerRecommendationEngine.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Customer Recommendation Engine
 * ==========================================================
 */

var CustomerRecommendationEngine = {


  /**
   * Gera recomendações personalizadas.
   */
  generate: function(data) {

    var recommendations = [];


    if (
      data.risk === "HIGH"
    ) {

      recommendations.push(
        "Executar campanha de reativação do cliente"
      );

    }


    if (
      data.score >= 90
    ) {

      recommendations.push(
        "Apresentar funcionalidades avançadas"
      );

    }


    if (
      data.behavior === "LOW_ACTIVITY"
    ) {

      recommendations.push(
        "Enviar orientação de primeiros passos"
      );

    }


    if (
      recommendations.length === 0
    ) {

      recommendations.push(
        "Continuar acompanhamento do cliente"
      );

    }


    return {

      customer:
        data.customer || "",


      recommendations:
        recommendations,


      priority:
        this.calculatePriority(
          data
        ),


      status:
        "ACTIVE",


      timestamp:
        new Date()

    };

  },


  /**
   * Calcula prioridade da ação.
   */
  calculatePriority: function(data) {


    if (
      data.risk === "HIGH"
    ) {

      return "HIGH";

    }


    if (
      data.score >= 90
    ) {

      return "MEDIUM";

    }


    return "LOW";


  },


  /**
   * Conta recomendações.
   */
  count: function(result) {

    return result.recommendations.length;

  },


  /**
   * Resumo.
   */
  summarize: function(result) {

    return {

      customer:
        result.customer,


      recommendations:
        result.recommendations.length,


      priority:
        result.priority,


      status:
        result.status

    };

  }


};
