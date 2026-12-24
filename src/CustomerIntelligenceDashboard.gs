/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * CustomerIntelligenceDashboard.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence
 * Dashboard
 * ==========================================================
 */

var CustomerIntelligenceDashboard = {


  /**
   * Cria dashboard.
   */
  create: function() {

    return {

      metrics: {

        customers: 0,

        highlyEngaged: 0,

        active: 0,

        atRisk: 0,

        recommendations: 0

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
   * Resume dashboard.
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
