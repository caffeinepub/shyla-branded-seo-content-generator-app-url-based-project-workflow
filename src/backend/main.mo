import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type ProjectMeta = {
    id : Text;
    title : Text;
    timestamp : Time.Time;
    isService : Bool;
    owner : Principal;
    status : ProjectStatus;
  };

  module ProjectMeta {
    public func compare(meta1 : ProjectMeta, meta2 : ProjectMeta) : Order.Order {
      Text.compare(meta1.title, meta2.title);
    };
  };

  type ProjectContent = {
    seoTitleOptions : [Text];
    metaDescriptions : [Text];
    h1Outline : [Text];
    h2Outline : [Text];
    inboundLinks : [SEOEntry];
    outboundLinks : [SEOEntry];
    valueProps : [Text];
    guarantees : [Text];
    proofElements : [Text];
    experiencePoints : [Text];
    pricingPackages : ?[Text];
    faqEntries : [FAQEntry];
    schemaBlock : Text;
    mainProductSchema : ProductSchema;
    productVariants : [ProductSchema];
  };

  type SEOEntry = {
    title : Text;
    url : Text;
  };

  type FAQEntry = {
    question : Text;
    answer : Text;
  };

  type ProductSchema = {
    category : Text;
    familySibling : Text;
    features : [Text];
  };

  type ProjectSettings = {
    effectivenessPromise : Text;
    usabilityPromise : Text;
    easeOfIntegration : Text;
    longevity : Text;
    additionalMessaging : Text;
  };

  type ProjectStatus = {
    #draft;
    #active;
    #completed;
    #archived;
  };

  public type UserProfile = {
    name : Text;
  };

  let projectMetas = Map.empty<Text, ProjectMeta>();
  let savedProjects = Map.empty<Text, ProjectContent>();
  let userSettings = Map.empty<Principal, ProjectSettings>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  public shared ({ caller }) func saveProjectContent(projectId : Text, content : ProjectContent) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save project content");
    };
    
    // Verify ownership
    switch (projectMetas.get(projectId)) {
      case (null) { Runtime.trap("Project not found") };
      case (?meta) {
        if (meta.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only modify your own projects");
        };
      };
    };
    
    savedProjects.add(projectId, content);
  };

  public shared ({ caller }) func updateProjectMeta(id : Text, title : Text, isService : Bool, status : ProjectStatus) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can update project metadata");
    };
    
    // Check if project exists and verify ownership
    switch (projectMetas.get(id)) {
      case (null) {
        // New project - caller becomes owner
        let meta : ProjectMeta = {
          id;
          title;
          timestamp = Time.now();
          isService;
          owner = caller;
          status;
        };
        projectMetas.add(id, meta);
      };
      case (?existingMeta) {
        // Existing project - verify ownership
        if (existingMeta.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only modify your own projects");
        };
        let meta : ProjectMeta = {
          id;
          title;
          timestamp = Time.now();
          isService;
          owner = existingMeta.owner; // Preserve original owner
          status;
        };
        projectMetas.add(id, meta);
      };
    };
  };

  public shared ({ caller }) func saveProjectSettings(settings : ProjectSettings) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save settings");
    };
    userSettings.add(caller, settings);
  };

  public query ({ caller }) func fetchProjectMeta(projectId : Text) : async ProjectMeta {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view projects");
    };
    
    switch (projectMetas.get(projectId)) {
      case (null) { Runtime.trap("Project not found") };
      case (?meta) {
        // Verify ownership or admin
        if (meta.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own projects");
        };
        meta;
      };
    };
  };

  public query ({ caller }) func fetchProjectContent(projectId : Text) : async ProjectContent {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view project content");
    };
    
    // Verify ownership
    switch (projectMetas.get(projectId)) {
      case (null) { Runtime.trap("Project not found") };
      case (?meta) {
        if (meta.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Can only view your own projects");
        };
      };
    };
    
    switch (savedProjects.get(projectId)) {
      case (null) { Runtime.trap("Project content not found") };
      case (?content) { content };
    };
  };

  public query ({ caller }) func listSortedProjects() : async [ProjectMeta] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can list projects");
    };
    
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    
    // Filter projects: show all for admins, only owned projects for regular users
    let filteredProjects = if (isAdmin) {
      projectMetas.values().toArray();
    } else {
      projectMetas.values().toArray().filter(func(meta : ProjectMeta) : Bool {
        meta.owner == caller;
      });
    };
    
    filteredProjects.sort();
  };
};
