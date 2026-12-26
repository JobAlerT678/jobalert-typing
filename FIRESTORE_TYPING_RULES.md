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
```

These rules let any visitor read public leaderboard rows, but only an authenticated student can create a row under their own Firebase UID. Students cannot edit or delete submitted leaderboard entries.
