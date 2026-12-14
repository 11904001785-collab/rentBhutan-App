# RentBhutan — updated project notes

## Included reliability updates

- Local profile rows are keyed by the authenticated Firebase UID. The shared `local-user` profile is no longer used.
- Saved properties are loaded and changed only for the signed-in Firebase UID.
- Notifications are scoped by Firebase UID and the role loaded from the Firestore user profile. Route parameters are not used as an authorization source.
- SQLite adds the `notifications.user_id` column and supporting indexes on first launch. Old notifications without an owner are intentionally not shown to any account because their original owner cannot be established safely.
- Demo properties use the `demo` sync marker and `demo_` IDs. Published cloud listings are reconciled against Firestore; stale cached cloud listings are removed after a successful sync. Demo data remains local.
- Chat conversations and messages are restored from the account's SQLite cache while Firestore listeners reconnect. Firestore remains the source of truth and real-time listeners/sending are retained.
- Forgot Password now calls Firebase `sendPasswordResetEmail`; the old simulated six-digit OTP flow is no longer used for password resets.
- Login no longer displays non-functional Google/Facebook sign-in buttons or the OR divider.
- Registration attempts to roll back a newly created Firebase Auth account if the Firestore profile write fails, rather than silently leaving an incomplete account.
- Profile updates are awaited and report errors. Email is read-only in Edit Profile because changing it safely requires Firebase re-authentication and a separate verified email-change flow. Profile photos currently remain on this device; Firebase Storage is not configured in this project.

## Install and run

1. Install Node.js 24.12 or newer and Android Studio (with Android SDK/platform tools).
2. Extract the ZIP to a normal writable folder.
3. Open that folder in VS Code or PowerShell.
4. Run `npm ci` to install the exact locked dependencies.
5. Check `src/services/firebase.js` and `google-services.json` are configured for the Firebase project you own. Do not publish private service credentials. The Firebase web config is not a substitute for Firestore security rules.
6. In Firebase Console, enable Email/Password under Authentication and create a Firestore database.
7. Configure Firestore security rules so each authenticated user can read/write only their own `users/{uid}` profile; properties can be read according to the app's published-listing policy and written/deleted only by their `createdBy` owner; chat documents/messages must be limited to participants.
8. Run `npx expo start`. Press `a` to open the Android emulator, or scan the QR code with a compatible Expo development client.

## Important migration notes

- SQLite migrations are additive and run automatically when the app opens. Do not delete `rentbhutan.db` if you need to preserve local cached chat history.
- Existing saved rows attached to the old shared `local-user` key cannot be assigned to a Firebase account safely. They are left untouched but are not displayed to users. Re-save those properties while signed in.
- Old notifications with a null `user_id` are intentionally hidden rather than exposed to the first account that signs in.
- If the registration rollback itself fails, the app displays a warning. Check Firebase Authentication and Firestore before attempting registration again.

## Verification scope

This package contains the project source and lockfile, not `node_modules`. Run `npm ci` and test on an Android emulator/device with your Firebase project and security rules. Cloud behavior cannot be fully validated without access to that Firebase project and its rules.

## Follow-up fixes: notifications navigation and chat diagnostics

- The notifications screen now obtains the account role from `ProfileContext` rather than referencing an undefined `role` variable or trusting a navigation parameter.
- The notifications screen no longer marks the Chat tab as active while displaying notifications.
- The chats list now uses the role loaded from the authenticated Firebase profile through `ChatContext`, rather than a route parameter.
- Conversation startup now logs the exact Firestore operation that fails (property read, tenant profile read, existing-chat check, chat creation, or final confirmation). This makes a Firestore `permission-denied` error actionable without weakening Firestore security rules.

If conversation creation is still denied, check the exact operation printed in the Metro/Android log. For a new conversation, verify that the selected Firestore property document has `status: "published"` and `createdBy` equal to the landlord's Firebase Authentication UID, and that the signed-in user's `users/{uid}` document has `role: "tenant"`. The Firestore rules were not changed by this update.
