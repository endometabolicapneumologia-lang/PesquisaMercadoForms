/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsCustomerIntelligence.gs
 *
 * Version: 3.3.0
 *
 * Customer Intelligence Tests
 * ==========================================================
 */

var TestsCustomerIntelligence = {


  runAll: function() {


    Logger.log(
      "Iniciando Customer Intelligence Tests"
    );


    var behavior =
      BehaviorAnalyzer.analyze({

        customer:
          "CUSTOMER_001",

        actions:
          3

      });


    Logger.log(
      BehaviorAnalyzer.summarize(
        behavior
      )
    );


    var score =
      EngagementScore.calculate({

        customer:
          behavior.customer,

        actions:
          behavior.actions

      });


    Logger.log(
      EngagementScore.summarize(
        score
      )
    );


    var retention =
      RetentionEngine.analyze(
        score
      );


    Logger.log(
      RetentionEngine.summarize(
        retention
      )
    );


    var recommendation =
      CustomerRecommendationEngine.generate({

        customer:
          behavior.customer,

        score:
          score.score,

        risk:
          retention.risk,

        behavior:
          behavior.behavior

      });


    Logger.log(
      CustomerRecommendationEngine.summarize(
        recommendation
      )
    );


    var insights =
      CustomerInsights.create({

        customer:
          behavior.customer

      });


    CustomerInsights.addInsight(
      insights,
      recommendation.recommendations[0]
    );


    Logger.log(
      CustomerInsights.summarize(
        insights
      )
    );


    var dashboard =
      CustomerIntelligenceDashboard.create();


    dashboard =
      CustomerIntelligenceDashboard.updateMetric(
        dashboard,
        "customers",
        1
      );


    dashboard =
      CustomerIntelligenceDashboard.updateMetric(
        dashboard,
        "atRisk",
        retention.risk === "HIGH" ? 1 : 0
      );


    dashboard =
      CustomerIntelligenceDashboard.updateMetric(
        dashboard,
        "recommendations",
        recommendation.recommendations.length
      );


    Logger.log(
      CustomerIntelligenceDashboard.summarize(
        dashboard
      )
    );


    Logger.log(
      "Customer Intelligence funcionando"
    );


  }


};
