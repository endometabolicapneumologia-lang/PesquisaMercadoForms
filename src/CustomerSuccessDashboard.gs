/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerSuccessDashboard.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence
 * Dashboard
 * ==========================================================
 */

var CustomerSuccessDashboard = {


  /**
   * Cria dashboard.
   */
  create: function() {

    return {

      metrics: {

        customers: 0,

        healthy: 0,

        warning: 0,

        critical: 0,

        churnRisk: 0,

        successOpportunities: 0

      },


      status:
        "ACTIVE"

    };

  },


  /**
   * Atualiza métrica.
   */
  updateMetric: function(
    dashboard,
    metric,
    value
  ) {


    if (
      dashboard.metrics.hasOwnProperty(metric)
    ) {

      dashboard.metrics[metric] =
        value;

    }


    return dashboard;

  },


  /**
   * Resumo.
   */
  summarize: function(
    dashboard
  ) {

    return {

      metrics:
        dashboard.metrics,

      status:
        dashboard.status

    };

  }


};
