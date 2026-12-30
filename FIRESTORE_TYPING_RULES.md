# JobAlert Typing — Firestore rules

The Typing site writes to two separate collections in the existing Firebase project:

- `typing_site_attempts` — public typing leaderboard results.
- `typing_site_mock_attempts` — public mock-test leaderboard results.

## Important: updating an existing Firestore ruleset

This project already has live JobAlert and JobAlert Typing rules. **Do not paste this document over the complete Firebase Rules editor.** Keep the existing outer `rules_version`, `service cloud.firestore`, `match /databases/{database}/documents`, the JobAlert `/users` and `/leaderboards` matches, and both Typing attempt matches.

For the Owner permission system, update existing Typing blocks rather than creating duplicate matches:
1. Replace the existing `isTypingOwner()` and `isTypingAdmin()` helper definitions with the helper definitions below, including the new `hasTypingPermission(permission)`.
2. Replace the existing `match /typing_site_admins/{adminUid}` block with the Owner-managed version below. This allows the Owner to assign only the listed permission values.
3. Replace existing `typing_site_users`, `typing_site_content`, `mock_website_content`, `typing_site_messages`, `typing_site_course_requests`, and `typing_site_course_access` match blocks with the permission-aware versions below.
4. Add `match /typing_site_courses/{courseId}` once, if it is not already present.
5. Keep all unrelated JobAlert rules unchanged, then Publish.

The permission names are `content`, `mocksite`, `students`, `results`, `messages`, and `enrollments`. Owner accounts have all permissions automatically. An Admin document with no permissions gets no Admin sections until the Owner assigns them.


In Firebase Console → Firestore Database → Rules, keep your existing JobAlert App rules and add these two `match` blocks **inside** the existing `match /databases/{database}/documents` block. Do not replace unrelated rules.

```text
match /typing_site_attempts/{attemptId} {
  allow read: if true;
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid
    && request.resource.data.keys().hasOnly([
      "userId", "name", "exam", "layout", "title",
      "net", "gross", "accuracy", "full", "half",
      "at", "atMs", "dailyKey"
    ])
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 60
    && request.resource.data.layout in ["kruti", "inscript", "en"]
    && request.resource.data.net is number
    && request.resource.data.net >= 0
    && request.resource.data.net <= 500
    && request.resource.data.gross is number
    && request.resource.data.accuracy is number
    && request.resource.data.accuracy >= 0
    && request.resource.data.accuracy <= 100
    && request.resource.data.atMs is number;
  allow update, delete: if false;
}

match /typing_site_mock_attempts/{attemptId} {
  allow read: if true;
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid
    && request.resource.data.keys().hasOnly([
      "userId", "name", "mock", "title",
      "score", "max", "right", "wrong", "at", "atMs"
    ])
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 60
    && request.resource.data.score is number
    && request.resource.data.max is number
    && request.resource.data.right is number
    && request.resource.data.wrong is number
    && request.resource.data.atMs is number;
  allow update, delete: if false;
}

function isTypingOwner() {
  return request.auth != null
    && exists(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid))
    && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.role == "owner";
}
function hasTypingPermission(permission) {
  return isTypingOwner()
    || (request.auth != null
      && exists(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid))
      && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.role == "admin"
      && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.permissions is list
      && permission in get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.permissions);
}
function isTypingAdmin() {
  return isTypingOwner()
    || (request.auth != null
      && exists(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid))
      && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.role == "admin");
}
match /typing_site_admins/{adminUid} {
  allow get: if request.auth != null && (request.auth.uid == adminUid || isTypingOwner());
  allow list: if isTypingOwner();
  allow create: if (
      request.auth != null
      && request.auth.uid == adminUid
      && request.auth.token.email == "tripathilalla24@gmail.com"
      && request.resource.data.role == "owner"
      && request.resource.data.email == request.auth.token.email
    ) || (
      isTypingOwner()
      && request.resource.data.role == "admin"
      && request.resource.data.keys().hasOnly(["role","email","name","createdAt","createdBy","permissions"])
      && request.resource.data.email is string
      && request.resource.data.email.size() > 3
      && request.resource.data.permissions is list
      && request.resource.data.permissions.hasOnly(["content","mocksite","students","results","messages","enrollments"])
    );
  allow update: if isTypingOwner()
    && resource.data.role == "admin"
    && request.resource.data.role == "admin"
    && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["permissions","name","email"])
    && request.resource.data.permissions is list
    && request.resource.data.permissions.hasOnly(["content","mocksite","students","results","messages","enrollments"]);
  allow delete: if isTypingOwner() && resource.data.role == "admin";
}

match /typing_site_users/{studentUid} {
  allow get: if request.auth != null
    && (request.auth.uid == studentUid || hasTypingPermission("students"));
  allow list: if hasTypingPermission("students");
  allow create, update: if request.auth != null
    && request.auth.uid == studentUid
    && request.resource.data.userId == studentUid
    && request.resource.data.keys().hasOnly(["userId","name","email","exam","district","updatedAt","atMs"])
    && request.resource.data.name is string
    && request.resource.data.email is string
    && request.resource.data.exam is string
    && (!("district" in request.resource.data) || (request.resource.data.district is string && request.resource.data.district.size() <= 80))
    && request.resource.data.atMs is number;
  allow delete: if hasTypingPermission("students");
}

match /typing_site_public_profiles/{studentUid} {
  // Public leaderboard projection: deliberately excludes email and other private profile fields.
  allow read: if true;
  allow create, update: if request.auth != null
    && request.auth.uid == studentUid
    && request.resource.data.userId == studentUid
    && request.resource.data.keys().hasOnly(["userId","name","district","updatedAt","atMs"])
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 60
    && request.resource.data.district is string
    && request.resource.data.district.size() > 0
    && request.resource.data.district.size() <= 80
    && request.resource.data.updatedAt is string
    && request.resource.data.atMs is number;
  allow delete: if request.auth != null && request.auth.uid == studentUid;
}

match /typing_site_content/{contentId} {
  allow read: if true;
  allow create, update, delete: if hasTypingPermission("content");
}
```

These rules let any visitor read public leaderboard rows, but only an authenticated student can create a row under their own Firebase UID. Students cannot edit or delete submitted leaderboard entries. The Owner can assign a limited list of permissions to each Admin. Admins can only read or change the sections allowed by their assigned permissions; Owner-only controls manage Admins and custom courses. Existing public JobAlert rules and the separate typing leaderboard collections remain unchanged. The `typing_site_users` block lets students sync their own basic profile and lets only Admins with the Students permission read the student directory.


## Separate JobAlerT Mock Website content

Add this match block inside the same `match /databases/{database}/documents` block. It is separate from `typing_site_content`; only verified Typing Owner/Admin accounts can publish Mock Website sections, tests and questions. Public visitors can read published content.

```text
match /mock_website_content/{contentId} {
  allow read: if true;
  allow create, update, delete: if hasTypingPermission("mocksite");
}
```

Publish this additional rule in Firebase Console → Firestore Database → Rules without replacing your existing rules. The Admin Panel writes to `mock_website_content/public`, and the JobAlerT Mock Website reads that document.


## Contact form messages
Add this match block inside the existing `match /databases/{database}/documents {` block. It allows visitors to submit messages, but only signed-in typing admins/owners to read or delete them. Do not replace your existing rules.
```javascript
match /typing_site_messages/{messageId} {
  allow create: if request.resource.data.keys().hasOnly(["name", "from", "msg", "at", "status"])
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 80
    && request.resource.data.from is string
    && request.resource.data.from.size() > 0
    && request.resource.data.from.size() <= 120
    && request.resource.data.msg is string
    && request.resource.data.msg.size() > 0
    && request.resource.data.msg.size() <= 4000
    && request.resource.data.at is string
    && request.resource.data.status == "new";
  allow read, update, delete: if hasTypingPermission("messages");
}
```


## Course enrollment requests and approved access

Add these blocks inside the existing `match /databases/{database}/documents` block. Enrollment payment verification uses Sender Name and UTR / Transaction ID stored in Firestore. No Firebase Storage or payment screenshot upload is used.

```javascript
match /typing_site_course_requests/{requestId} {
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid
    && request.resource.data.status == "pending"
    && request.resource.data.keys().hasOnly([
      "userId", "courseId", "courseTitle", "coursePrice",
      "name", "mobile", "email", "senderName", "transactionId",
      "status", "createdAt", "createdAtMs"
    ])
    && ((request.resource.data.courseId in ["c1", "c2", "c3", "c4"]) || request.resource.data.courseId.matches("^custom_[a-z0-9]+$"))
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 80
    && request.resource.data.mobile is string
    && request.resource.data.mobile.matches("^[0-9]{10}$")
    && request.resource.data.email is string
    && request.resource.data.email.size() <= 120
    && request.resource.data.senderName is string
    && request.resource.data.senderName.size() > 0
    && request.resource.data.senderName.size() <= 80
    && request.resource.data.transactionId is string
    && request.resource.data.transactionId.matches("^[A-Za-z0-9-]{6,40}$")
    && request.resource.data.createdAtMs is number;
  allow get, list: if hasTypingPermission("enrollments")
    || (request.auth != null && resource.data.userId == request.auth.uid);
  allow update: if hasTypingPermission("enrollments")
    && request.resource.data.userId == resource.data.userId
    && request.resource.data.courseId == resource.data.courseId
    && request.resource.data.status in ["pending", "approved", "rejected"];
  allow delete: if hasTypingPermission("enrollments");
}

match /typing_site_course_access/{accessId} {
  allow read: if hasTypingPermission("enrollments")
    || (request.auth != null && resource.data.userId == request.auth.uid);
  allow create, update: if hasTypingPermission("enrollments")
    && request.resource.data.userId is string
    && ((request.resource.data.courseId in ["c1", "c2", "c3", "c4"]) || request.resource.data.courseId.matches("^custom_[a-z0-9]+$"))
    && request.resource.data.status in ["active", "revoked"];
  allow delete: if hasTypingPermission("enrollments");
}

match /typing_site_courses/{courseId} {
  allow read: if true;
  allow create, update: if isTypingOwner()
    && request.resource.data.keys().hasOnly(["title","sub","price","mrp","icon","features","active","createdAt","createdBy"]);
  allow delete: if isTypingOwner();
}
```



## Paid-course batch content (Typing-only)

Add the following block once inside the existing `match /databases/{database}/documents` block. Keep all existing JobAlert and Typing matches unchanged. It is restricted to the Typing collections and uses the existing Typing Owner/Admin permission helper.

```javascript
function hasActiveTypingCourseAccess(courseId) {
  return request.auth != null
    && exists(/databases/$(database)/documents/typing_site_course_access/$(request.auth.uid + "_" + courseId))
    && get(/databases/$(database)/documents/typing_site_course_access/$(request.auth.uid + "_" + courseId)).data.userId == request.auth.uid
    && get(/databases/$(database)/documents/typing_site_course_access/$(request.auth.uid + "_" + courseId)).data.courseId == courseId
    && get(/databases/$(database)/documents/typing_site_course_access/$(request.auth.uid + "_" + courseId)).data.status == "active";
}

match /typing_site_course_content/{contentId} {
  allow get, list: if hasTypingPermission("content")
    || (resource.data.active == true && hasActiveTypingCourseAccess(resource.data.courseId));
  allow create: if hasTypingPermission("content")
    && request.resource.data.courseId is string
    && request.resource.data.title is string
    && request.resource.data.type in ["section", "pdf", "video", "link", "note"];
  allow update: if hasTypingPermission("content");
  allow delete: if hasTypingPermission("content");
}
```

### Firebase Storage rules for paid-course files

A separate `storage.rules` file is included in this repository. It permits file reads only to Typing Owner/Admins with the `content` permission or students whose Typing course-access document is active. Upload, replace and delete are limited to those Typing content admins. These rules do not reference JobAlert App collections.

**Important:** deploy the Firestore block and Storage rules in Firebase Console / Firebase CLI before using uploads. The website code cannot publish Firebase security rules automatically. The student file viewer uses authenticated Storage SDK reads rather than saving public download-token URLs, so Storage rules remain in the access path.


### Storage CORS note

The student file viewer uses Firebase Storage `getBlob()` so each file read is authenticated and checked against Storage Rules (instead of handing out long-lived download-token URLs). Configure the bucket's CORS policy to allow the deployed site origin(s) and the `GET` method before testing file downloads; without CORS, browsers may block the blob read even when Storage Rules allow it. Do not make the bucket or `typing-paid-courses/**` public.


## Premium / Pro subscription enrollment requests

Add this block inside the existing `match /databases/{database}/documents` block. It is for the Typing site only. Keep all existing JobAlert App rules unchanged.

```javascript
match /typing_site_subscription_requests/{requestId} {
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid
    && request.resource.data.planId in ["premium", "pro"]
    && request.resource.data.status == "pending"
    && request.resource.data.name is string
    && request.resource.data.mobile is string
    && request.resource.data.mobile.matches("^[0-9]{10}$")
    && request.resource.data.email is string
    && request.resource.data.senderName is string
    && request.resource.data.transactionId is string
    && request.resource.data.transactionId.matches("^[A-Za-z0-9-]{6,40}$")
    && request.resource.data.createdAtMs is number;
  allow get, list: if hasTypingPermission("enrollments");
  allow update: if hasTypingPermission("enrollments")
    && request.resource.data.userId == resource.data.userId
    && request.resource.data.planId == resource.data.planId
    && request.resource.data.status in ["pending", "approved", "rejected"];
  allow delete: if hasTypingPermission("enrollments");
}
```

Deploy this additional block in the existing Typing Firestore rules before students submit subscription requests. Do not replace the complete rules file.

## Admin-managed Premium / Pro subscriptions

Add this block once inside the existing `match /databases/{database}/documents` block. It keeps subscription records separate from paid-course enrollment records. Students can read only their own subscription; Admins with the existing `enrollments` permission can list, activate, update, and deactivate subscriptions.

```javascript
match /typing_site_subscriptions/{studentUid} {
  allow get: if request.auth != null
    && (request.auth.uid == studentUid || hasTypingPermission("enrollments"));
  allow list: if hasTypingPermission("enrollments");
  allow create, update: if hasTypingPermission("enrollments")
    && request.resource.data.userId == studentUid
    && request.resource.data.planId in ["premium", "pro"]
    && request.resource.data.status in ["active", "inactive"]
    && request.resource.data.expiresAt is string;
  allow delete: if hasTypingPermission("enrollments");
}
```
