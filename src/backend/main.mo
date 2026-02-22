import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module CropTypes {
    public type CropCategory = {
      #cereal;
      #vegetable;
      #fruit;
      #cashCrop;
    };

    public type CropType = {
      name : Text;
      commonName : Text;
      category : CropCategory;
      typicalYieldPerAcre : Float;
      averageMarketPrice : Float;
      harvestCycleWeeks : Float;
    };

    public let wheat : CropType = {
      name = "wheat";
      commonName = "wheat";
      category = #cereal;
      typicalYieldPerAcre = 3000.0;
      averageMarketPrice = 6.5;
      harvestCycleWeeks = 12.0;
    };

    public let corn : CropType = {
      name = "corn";
      commonName = "corn";
      category = #cereal;
      typicalYieldPerAcre = 7000.0;
      averageMarketPrice = 5.2;
      harvestCycleWeeks = 16.0;
    };

    public let rice : CropType = {
      name = "rice";
      commonName = "paddy";
      category = #cereal;
      typicalYieldPerAcre = 3500.0;
      averageMarketPrice = 8.0;
      harvestCycleWeeks = 20.0;
    };

    public let tomato : CropType = {
      name = "tomato";
      commonName = "tomato";
      category = #vegetable;
      typicalYieldPerAcre = 12000.0;
      averageMarketPrice = 2.5;
      harvestCycleWeeks = 10.0;
    };

    public let potato : CropType = {
      name = "potato";
      commonName = "potato";
      category = #vegetable;
      typicalYieldPerAcre = 25000.0;
      averageMarketPrice = 1.8;
      harvestCycleWeeks = 14.0;
    };

    public let cabbage : CropType = {
      name = "cabbage";
      commonName = "cabbage";
      category = #vegetable;
      typicalYieldPerAcre = 18000.0;
      averageMarketPrice = 1.4;
      harvestCycleWeeks = 16.0;
    };

    public let onions : CropType = {
      name = "onions";
      commonName = "onions";
      category = #vegetable;
      typicalYieldPerAcre = 30000.0;
      averageMarketPrice = 2.0;
      harvestCycleWeeks = 18.0;
    };

    public let cotton : CropType = {
      name = "cotton";
      commonName = "cotton";
      category = #cashCrop;
      typicalYieldPerAcre = 1500.0;
      averageMarketPrice = 90.0;
      harvestCycleWeeks = 24.0;
    };

    public let sugarcane : CropType = {
      name = "sugarcane";
      commonName = "sugarcane";
      category = #cashCrop;
      typicalYieldPerAcre = 70000.0;
      averageMarketPrice = 0.6;
      harvestCycleWeeks = 30.0;
    };

    public let fruits : [CropType] = [
      {
        name = "banana";
        commonName = "banana";
        category = #fruit;
        typicalYieldPerAcre = 3000.0;
        averageMarketPrice = 12.0;
        harvestCycleWeeks = 52.0;
      },
      {
        name = "mango";
        commonName = "mango";
        category = #fruit;
        typicalYieldPerAcre = 500.0;
        averageMarketPrice = 50.0;
        harvestCycleWeeks = 208.0;
      },
    ];

    public func findCrop(searchTerm : Text) : ?CropType {
      let searchTermLower = searchTerm.toLower();
      let allCrops = [wheat, corn, rice, tomato, potato, cabbage, onions, cotton, sugarcane].concat(fruits);
      allCrops.find(
        func(crop) {
          searchTermLower.contains(#text(crop.name.toLower())) or
          searchTermLower.contains(#text(crop.commonName.toLower()))
        }
      );
    };
  };

  public type ForecastResult = {
    expectedRevenue : Float;
    profitMargin : Float;
    adjustedYield : Float;
    success : Bool;
    message : Text;
  };

  public type AcademySection = {
    title : Text;
    content : Text;
  };

  let vegetablePrices = Map.empty<Text, Nat>();
  let forecasts = Map.empty<Nat, Text>();
  let marketForecasts = Map.empty<Nat, Text>();
  let academySections = Map.empty<Nat, AcademySection>();
  var forecastCounter = 0;
  var marketForecastCounter = 0;
  let accessControlState = AccessControl.initState();
  var academySectionCounter = 0;

  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
    farmLocation : ?Text;
    primaryCrops : ?Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public type FarmInput = {
    cropType : Text;
    area : Float;
    inputCost : Float;
    expectedYield : Float;
    expectedSalePrice : Float;
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func predictProfitLoss(input : FarmInput) : async ForecastResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profit/loss predictions");
    };

    let cropData = switch (CropTypes.findCrop(input.cropType)) {
      case (null) {
        return {
          expectedRevenue = 0.0;
          profitMargin = 0.0;
          adjustedYield = 0.0;
          success = false;
          message = "Unknown crop type. Please enter a valid crop.";
        };
      };
      case (?data) { data };
    };

    let adjustedYield = input.expectedYield * (input.area / cropData.typicalYieldPerAcre);
    let revenue = adjustedYield * input.expectedSalePrice;
    let profitMargin = (revenue - input.inputCost) / input.inputCost * 100.0;

    {
      expectedRevenue = revenue;
      profitMargin;
      adjustedYield;
      success = profitMargin > 0.0;
      message = if (profitMargin > 0.0) {
        "Complete data with profit margin";
      } else if (profitMargin > -30.0) {
        "Partial loss, consider optimizing costs.";
      } else {
        "Significant loss, reconsider crop.";
      };
    };
  };

  public query ({ caller }) func getClosestCrop(cropType : Text) : async ?Text {
    let crop = CropTypes.findCrop(cropType);
    switch (crop) {
      case (null) { null };
      case (?data) { ?data.name };
    };
  };

  public query ({ caller }) func getAllVegetablePrices() : async [(Text, Nat)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view vegetable prices");
    };
    vegetablePrices.entries().toArray();
  };

  public query ({ caller }) func listForecasts() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view forecasts");
    };
    forecasts.values().toArray();
  };

  public query ({ caller }) func getDataFromStorage(_vegetable : Text) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access storage data");
    };
    if (vegetablePrices.isEmpty()) {
      "No data available";
    } else {
      "Data not found for vegetable";
    };
  };

  public query ({ caller }) func getForecastsWithIds() : async [(Nat, Text)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view forecasts");
    };
    forecasts.entries().toArray();
  };

  public shared ({ caller }) func addForecast(forecast : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can add forecasts");
    };
    let id = forecastCounter;
    forecasts.add(id, forecast);
    forecastCounter += 1;
    id;
  };

  public shared ({ caller }) func addMultipleForecasts(forecastsArray : [Text]) : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can add forecasts");
    };
    let newIds = forecastsArray.map(
      func(forecast) {
        let id = forecastCounter;
        forecasts.add(id, forecast);
        forecastCounter += 1;
        id;
      }
    );
    newIds;
  };

  public shared ({ caller }) func clearAllForecasts() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can clear all forecasts");
    };
    forecasts.clear();
  };

  public shared ({ caller }) func addMarketForecast(
    crop : Text,
    expectedPrice : Float,
    priceDirection : Text,
    confidenceRange : Float,
    timespan : Float,
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can add market forecasts");
    };
    let id = marketForecastCounter;
    let marketForecast = "Market Forecast: " # crop # " - " # priceDirection;
    marketForecasts.add(id, marketForecast);
    marketForecastCounter += 1;
    id;
  };

  public query ({ caller }) func getAllMarketForecasts() : async [(Nat, Text)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view market forecasts");
    };
    marketForecasts.entries().toArray();
  };

  public query ({ caller }) func getAcademySection(id : Nat) : async ?AcademySection {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access Academy content");
    };
    academySections.get(id);
  };

  public query ({ caller }) func getAllAcademySections() : async [(Nat, AcademySection)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access Academy content");
    };
    academySections.entries().toArray();
  };

  public shared ({ caller }) func addAcademySection(section : AcademySection) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can add Academy Sections");
    };
    let id = academySectionCounter;
    academySections.add(id, section);
    academySectionCounter += 1;
    id;
  };

  public shared ({ caller }) func addMultipleAcademySections(sections : [AcademySection]) : async [Nat] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can add Academy Sections");
    };
    let newIds = sections.map(
      func(section) {
        let id = academySectionCounter;
        academySections.add(id, section);
        academySectionCounter += 1;
        id;
      }
    );
    newIds;
  };

  public shared ({ caller }) func clearAllAcademySections() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admin role can clear Academy Sections");
    };
    academySections.clear();
  };
};
