/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * TestsAutonomousIntelligence.gs
 *
 * Version: 2.6.0
 *
 * Autonomous Market Intelligence Tests
 * ==========================================================
 */

var TestsAutonomousIntelligence = {


  runAll: function() {


    Validation.logInfo(
      "Iniciando Autonomous Market Intelligence Tests"
    );


    var monitor =
      MarketMonitor.create({
        observations: [
          "Aumento da demanda por orçamento",
          "Clientes buscando gestão simples"
        ]
      });


    monitor =
      MarketMonitor.analyze(
        monitor
      );


    Logger.log(
      MarketMonitor.summarize(
        monitor
      )
    );


    var detector =
      SignalDetector.create({
        inputs:
          monitor.data.signals
      });


    detector =
      SignalDetector.analyze(
        detector
      );


    Logger.log(
      SignalDetector.summarize(
        detector
      )
    );


    var recommendation =
      AutoRecommendationEngine.create({
        signals:
          detector.data.signals
      });


    recommendation =
      AutoRecommendationEngine.analyze(
        recommendation
      );


    Logger.log(
      AutoRecommendationEngine.summarize(
        recommendation
      )
    );


    var learning =
      LearningLoop.create({
        decisions:
          recommendation.data.recommendations
      });


    LearningLoop.addOutcome(
      learning,
      "Recomendação validada"
    );


    learning =
      LearningLoop.analyze(
        learning
      );


    Logger.log(
      LearningLoop.summarize(
        learning
      )
    );


    var optimizer =
      StrategyOptimizer.create({
        strategies:
          recommendation.data.recommendations
      });


    optimizer =
      StrategyOptimizer.analyze(
        optimizer
      );


    Logger.log(
      StrategyOptimizer.summarize(
        optimizer
      )
    );


    Validation.logInfo(
      "Autonomous Market Intelligence funcionando"
    );


  }


};
