import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Option "mo:core/Option";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Int "mo:core/Int";
import MixinAuthorization "authorization/MixinAuthorization";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";

actor {
  module ContactSubmission {
    public func compare(s1 : ContactSubmission, s2 : ContactSubmission) : Order.Order {
      Text.compare(s1.id, s2.id);
    };

    public func compareByTimestamp(s1 : ContactSubmission, s2 : ContactSubmission) : Order.Order {
      Int.compare(s1.timestamp, s2.timestamp);
    };
  };

  module ServiceListingEntry {
    public func compareByDisplayOrder(entry1 : ServiceListingEntry, entry2 : ServiceListingEntry) : Order.Order {
      Int.compare(entry1.displayOrder, entry2.displayOrder);
    };
  };

  public type SiteSettings = {
    organizationName : Text;
    tagline : Text;
    heroImage : Storage.ExternalBlob;
    aboutText : Text;
  };

  type ServiceListingEntryInternal = {
    id : Text;
    title : Text;
    shortDescription : Text;
    longDescription : Text;
    photo : ?Storage.ExternalBlob;
    videoUrl : Text;
    displayOrder : Int;
  };

  public type ServiceListingEntry = {
    id : Text;
    title : Text;
    shortDescription : Text;
    longDescription : Text;
    photo : ?Storage.ExternalBlob;
    videoUrl : Text;
    displayOrder : Int;
  };

  public type ContactSubmission = {
    id : Text;
    name : Text;
    email : Text;
    phone : ?Text;
    message : Text;
    timestamp : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  let contactSubmissions = Map.empty<Text, ContactSubmission>();
  let serviceEntries = Map.empty<Text, ServiceListingEntryInternal>();
  var siteSettings : ?SiteSettings = null;
  let userProfiles = Map.empty<Principal, UserProfile>();

  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Functions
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

  // Service Listing Functions
  public query ({ caller }) func getServiceListingEntries() : async [ServiceListingEntry] {
    serviceEntries.values().toArray().map<ServiceListingEntryInternal, ServiceListingEntry>(
      func(x) { internalToExternalListing(x) }
    ).sort(ServiceListingEntry.compareByDisplayOrder);
  };

  func internalToExternalListing(x : ServiceListingEntryInternal) : ServiceListingEntry {
    {
      x with
      photo = x.photo;
    };
  };

  public query ({ caller }) func getServiceListingById(id : Text) : async ServiceListingEntry {
    switch (serviceEntries.get(id)) {
      case (null) { Runtime.trap("Service listing not found") };
      case (?listing) { internalToExternalListing(listing) };
    };
  };

  public shared ({ caller }) func createServiceListingEntry(entry : ServiceListingEntryInternal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create entries");
    };
    if (serviceEntries.containsKey(entry.id)) { Runtime.trap("Service listing already exists") };
    serviceEntries.add(entry.id, entry);
  };

  public shared ({ caller }) func updateServiceListingEntry(id : Text, entry : ServiceListingEntryInternal) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update entries");
    };
    switch (serviceEntries.get(id)) {
      case (null) { Runtime.trap("Service listing not found") };
      case (?existing) {
        ignore existing;
        serviceEntries.add(id, entry);
      };
    };
  };

  public shared ({ caller }) func deleteServiceListingEntry(id : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete entries");
    };
    if (not serviceEntries.containsKey(id)) { Runtime.trap("Service listing not found") };
    serviceEntries.remove(id);
  };

  // Contact Form Functions
  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view submissions");
    };
    contactSubmissions.values().toArray().sort(ContactSubmission.compareByTimestamp);
  };

  public shared ({ caller }) func submitContactForm(submission : ContactSubmission) : async () {
    if (contactSubmissions.containsKey(submission.id)) { Runtime.trap("Submission already exists") };
    if (submission.message.trim(#char ' ').isEmpty()) { Runtime.trap("Message cannot be empty") };
    if (submission.name.trim(#char ' ').isEmpty()) { Runtime.trap("Name cannot be empty") };
    let newSubmission : ContactSubmission = { submission with timestamp = Time.now() };
    contactSubmissions.add(submission.id, newSubmission);
  };

  // Site Settings Functions
  public query ({ caller }) func getSiteSettings() : async ?SiteSettings {
    siteSettings;
  };

  public shared ({ caller }) func updateSiteSettings(settings : SiteSettings) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update settings");
    };
    if (settings.organizationName.trim(#char ' ').isEmpty()) { Runtime.trap("Organization name cannot be empty") };
    siteSettings := ?settings;
  };
};
