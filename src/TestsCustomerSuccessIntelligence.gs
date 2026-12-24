/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsCustomerSuccessIntelligence.gs
 *
 * Version: 3.4.0
 *
 * Customer Success Intelligence Tests
 * ==========================================================
 */

var TestsCustomerSuccessIntelligence = {


  runAll: function() {


    Logger.log(
      "Iniciando Customer Success Intelligence Tests"
    );


    var health =
      CustomerHealthScore.calculate({

        customer:
          "CUSTOMER_001",

        engagement:
          30,

        usage:
          20,

        successSignals:
          10

      });


    Logger.log(
      CustomerHealthScore.summarize(
        health
      )
    );


    var journey =
      CustomerJourneyAnalyzer.analyze({

        customer:
          health.customer,

        usage:
          15

      });


    Logger.log(
      CustomerJourneyAnalyzer.summarize(
        journey
      )
    );


    var success =
      SuccessPredictionEngine.predict({

        customer:
          health.customer,

        healthScore:
          health.score,

        stage:
          journey.stage

      });


    Logger.log(
      SuccessPredictionEngine.summarize(
        success
      )
    );


    var churn =
      ChurnPredictionEngine.predict({

        customer:
          health.customer,

        health:
          health.health,

        stage:
          journey.stage,

        usage:
          journey.usage

      });


    Logger.log(
      ChurnPredictionEngine.summarize(
        churn
      )
    );


    var action =
      CustomerSuccessEngine.analyze({

        customer:
          health.customer,

        health:
          health.health,

        success:
          success.success,

        churnRisk:
          churn.churnRisk

      });


    Logger.log(
      CustomerSuccessEngine.summarize(
        action
      )
    );


    var dashboard =
      CustomerSuccessDashboard.create();


    dashboard =
      CustomerSuccessDashboard.updateMetric(
        dashboard,
        "customers",
        1
      );


    dashboard =
      CustomerSuccessDashboard.updateMetric(
        dashboard,
        "healthy",
        health.health === "HEALTHY" ? 1 : 0
      );


    dashboard =
      CustomerSuccessDashboard.updateMetric(
        dashboard,
        "successOpportunities",
        success.success === "HIGH_SUCCESS" ? 1 : 0
      );


    dashboard =
      CustomerSuccessDashboard.updateMetric(
        dashboard,
        "churnRisk",
        churn.churnRisk === "HIGH_RISK" ? 1 : 0
      );


    Logger.log(
      CustomerSuccessDashboard.summarize(
        dashboard
      )
    );


    Logger.log(
      "Customer Success Intelligence funcionando"
    );


  }


};
