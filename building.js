

    const buildingGeoJSON = {
      type: "FeatureCollection",
      features: [
        {
          type: "Feature",
          properties: {
            name: "Building 1",
            owner: "Raj Sharma",
            height: 20,
            area: 120,
            rooftype: "flat"
          },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [77.4105, 23.2590],
              [77.4110, 23.2590],
              [77.4110, 23.2595],
              [77.4105, 23.2595],
              [77.4105, 23.2590]
            ]]
          }
        },
        {
          type: "Feature",
          properties: {
            name: "Building 2",
            owner: "Amit Verma",
            height: 35,
            area: 200,
            rooftype: "gabled"
          },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [77.4112, 23.2590],
              [77.4117, 23.2590],
              [77.4117, 23.2595],
              [77.4112, 23.2595],
              [77.4112, 23.2590]
            ]]
          }
        },
        {
          type: "Feature",
          properties: {
            name: "Building 3",
            owner: "Neha Singh",
            height: 15,
            area: 90,
            rooftype: "flat"
          },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [77.4105, 23.2597],
              [77.4110, 23.2597],
              [77.4110, 23.2602],
              [77.4105, 23.2602],
              [77.4105, 23.2597]
            ]]
          }
        },
        {
          type: "Feature",
          properties: {
            name: "Building 4",
            owner: "Priya Patel",
            height: 50,
            area: 300,
            rooftype: "hipped"
          },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [77.4112, 23.2597],
              [77.4117, 23.2597],
              [77.4117, 23.2602],
              [77.4112, 23.2602],
              [77.4112, 23.2597]
            ]]
          }
        },
        {
          type: "Feature",
          properties: {
            name: "Building 5",
            owner: "Karan Mehta",
            height: 25,
            area: 150,
            rooftype: "flat"
          },
          geometry: {
            type: "Polygon",
            coordinates: [[
              [77.4119, 23.2593],
              [77.4124, 23.2593],
              [77.4124, 23.2598],
              [77.4119, 23.2598],
              [77.4119, 23.2593]
            ]]
          }
        }
      ]
    };
