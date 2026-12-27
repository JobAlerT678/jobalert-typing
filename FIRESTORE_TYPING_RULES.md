# JobAlert Typing — Firestore rules

The Typing site writes to two separate collections in the existing Firebase project:

- `typing_site_attempts` — public typing leaderboard results.
- `typing_site_mock_attempts` — public mock-test leaderboard results.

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
      && request.resource.data.keys().hasOnly(["role","email","name","createdAt","createdBy"])
      && request.resource.data.email is string
      && request.resource.data.email.size() > 3
    );
  allow update: if isTypingOwner() && resource.data.role == "admin"
    && request.resource.data.role == "admin";
  allow delete: if isTypingOwner() && resource.data.role == "admin";
}

function isTypingAdmin() {
  return request.auth != null
    && exists(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid))
    && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.role in ["owner", "admin"];
}
match /typing_site_users/{studentUid} {
  allow get: if request.auth != null
    && (request.auth.uid == studentUid || isTypingAdmin());
  allow list: if isTypingAdmin();
  allow create, update: if request.auth != null
    && request.auth.uid == studentUid
    && request.resource.data.userId == studentUid
    && request.resource.data.keys().hasOnly(["userId","name","email","exam","updatedAt","atMs"])
    && request.resource.data.name is string
    && request.resource.data.email is string
    && request.resource.data.exam is string
    && request.resource.data.atMs is number;
  allow delete: if isTypingAdmin();
}

match /typing_site_content/{contentId} {
  allow read: if true;
  allow create, update, delete: if request.auth != null
    && exists(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid))
    && get(/databases/$(database)/documents/typing_site_admins/$(request.auth.uid)).data.role in ["owner", "admin"];
}
```

These rules let any visitor read public leaderboard rows, but only an authenticated student can create a row under their own Firebase UID. Students cannot edit or delete submitted leaderboard entries. The `typing_site_admins` block adds the Owner bootstrap for `tripathilalla24@gmail.com` and lets that Owner manage Admin role documents. The `typing_site_users` block lets students sync their own basic profile and lets Admins read the student directory. The `typing_site_content` block lets the website read published passages, mocks, jobs and notices, while only verified Admins can write them.


## Separate JobAlerT Mock Website content

Add this match block inside the same `match /databases/{database}/documents` block. It is separate from `typing_site_content`; only verified Typing Owner/Admin accounts can publish Mock Website sections, tests and questions. Public visitors can read published content.

```text
match /mock_website_content/{contentId} {
  allow read: if true;
  allow create, update, delete: if isTypingAdmin();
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
  allow read, update, delete: if isTypingAdmin();
}
```


## Course enrollment requests and approved access

Add these blocks inside the existing `match /databases/{database}/documents` block. They use only JobAlert Typing collection names and the existing `isTypingAdmin()` helper. Do not replace or modify JobAlert App rules.

```javascript
match /typing_site_course_requests/{requestId} {
  allow create: if request.auth != null
    && request.resource.data.userId == request.auth.uid
    && request.resource.data.status == "pending"
    && request.resource.data.keys().hasOnly([
      "userId", "courseId", "courseTitle", "coursePrice",
      "name", "mobile", "email", "paymentScreenshotPath",
      "status", "createdAt", "createdAtMs"
    ])
    && request.resource.data.courseId in ["c1", "c2", "c3", "c4"]
    && request.resource.data.name is string
    && request.resource.data.name.size() > 0
    && request.resource.data.name.size() <= 80
    && request.resource.data.mobile is string
    && request.resource.data.mobile.matches("^[0-9]{10}$")
    && request.resource.data.email is string
    && request.resource.data.email.size() <= 120
    && request.resource.data.paymentScreenshotPath is string
    && request.resource.data.paymentScreenshotPath.matches("typing_course_payments/" + request.auth.uid + "/.*")
    && request.resource.data.createdAtMs is number;
  allow get, list: if isTypingAdmin()
    || (request.auth != null && resource.data.userId == request.auth.uid);
  allow update: if isTypingAdmin()
    && request.resource.data.userId == resource.data.userId
    && request.resource.data.courseId == resource.data.courseId
    && request.resource.data.status in ["pending", "approved", "rejected"];
  allow delete: if isTypingAdmin();
}

match /typing_site_course_access/{accessId} {
  allow read: if isTypingAdmin()
    || (request.auth != null && resource.data.userId == request.auth.uid);
  allow create, update: if isTypingAdmin()
    && request.resource.data.userId is string
    && request.resource.data.courseId in ["c1", "c2", "c3", "c4"]
    && request.resource.data.status in ["active", "revoked"];
  allow delete: if isTypingAdmin();
}
```

## Firebase Storage rules for course payment screenshots

In Firebase Console → Storage → Rules, add/publish these rules (Storage rules are separate from Firestore rules). They restrict each upload to its authenticated student's own request folder and allow only verified Typing Admins to view payment screenshots.

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isTypingAdmin() {
      return request.auth != null
        && firestore.exists(/databases/(default)/documents/typing_site_admins/$(request.auth.uid))
        && firestore.get(/databases/(default)/documents/typing_site_admins/$(request.auth.uid)).data.role in ["owner", "admin"];
    }
    match /typing_course_payments/{studentUid}/{fileName} {
      allow create: if request.auth != null
        && request.auth.uid == studentUid
        && request.resource.size <= 5 * 1024 * 1024
        && request.resource.contentType.matches('image/(jpeg|png|webp)');
      allow read: if request.auth != null
        && (request.auth.uid == studentUid || isTypingAdmin());
      allow update, delete: if isTypingAdmin();
    }
  }
}
```

Important: the website code can upload files only after the Firebase Storage service is enabled for the project and the Storage rules above are published. Firestore rules and Storage rules must both be published in Firebase Console. The repository documentation does not publish Firebase Console rules automatically.
