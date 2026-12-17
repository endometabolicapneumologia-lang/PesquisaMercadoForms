/**
 * ==========================================================
 * PesquisaMercadoForms
 *
 * RoadmapIntelligence.gs
 *
 * Version: 2.3.0
 *
 * Strategic Roadmap Intelligence Engine
 * ==========================================================
 */

var RoadmapIntelligence = {


  /**
   * Create roadmap intelligence entity
   */
  create: function(data) {

    return {

      id: Utilities.getUuid(),

      type: "ROADMAP_INTELLIGENCE",

      createdAt: new Date(),

      strategy:
        data.strategy || null,

      initiatives:
        data.initiatives || [],

      roadmapItems:
        [],

      status:
        "CREATED"

    };

  },


  /**
   * Generate roadmap
   */
  generate: function(roadmap) {


    roadmap.roadmapItems =
      this.prioritizeInitiatives(
        roadmap.initiatives
      );


    roadmap.status =
      "GENERATED";


    return roadmap;

  },


  /**
   * Prioritize initiatives
   */
  prioritizeInitiatives: function(initiatives) {


    return initiatives.map(function(item) {


      return {

        title:
          item.title,

        category:
          item.category,

        priority:
          item.priority,

        impact:
          item.impact,

        executionStage:
          RoadmapIntelligence
            .defineExecutionStage(
              item
            ),

        status:
          "PLANNED"

      };


    });

  },


  /**
   * Define execution stage
   */
  defineExecutionStage: function(item) {


    if (item.impact === "HIGH" &&
        item.priority === "HIGH") {

      return "NOW";

    }


    if (item.impact === "HIGH") {

      return "NEXT";

    }


    return "LATER";

  },


  /**
   * Calculate roadmap score
   */
  calculateRoadmapScore: function(roadmap) {


    if (!roadmap.roadmapItems.length) {

      return 0;

    }


    var score = 0;


    roadmap.roadmapItems.forEach(function(item) {


      if (item.executionStage === "NOW") {

        score += 100;

      }

      else if (item.executionStage === "NEXT") {

        score += 70;

      }

      else {

        score += 30;

      }


    });


    return score /
      roadmap.roadmapItems.length;

  },


  /**
   * Summary
   */
  summarize: function(roadmap) {


    return {

      type:
        roadmap.type,

      status:
        roadmap.status,

      items:
        roadmap.roadmapItems.length,

      score:
        this.calculateRoadmapScore(
          roadmap
        )

    };

  }


};
