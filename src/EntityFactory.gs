var EntityFactory = {

  create: function(type, data) {

    return {

      id: Utilities.getUuid(),

      type: type,

      status: data.status || "ACTIVE",

      createdAt: new Date(),

      updatedAt: new Date(),

      data: data || {}

    };

  }

};
