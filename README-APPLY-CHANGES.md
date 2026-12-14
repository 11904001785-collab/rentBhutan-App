# RentBhutan functional update patch

This ZIP contains replacement files for the existing RentBhutan repository. It is
an overlay/patch ZIP, **not a complete project export**. The repository itself was
left unchanged.

## Included change
The password-recovery flow now uses Firebase Authentication's
`sendPasswordResetEmail()` instead of accepting any six-digit demo OTP or showing
a false "password reset complete" message.

The existing blue visual style and Expo Router routes are retained. The old
`verify-otp` and `reset-password` route files remain as compatibility/information
screens so stale navigation does not imply that a fake OTP or locally entered
password can change the Firebase account password.

## Apply
1. Extract this ZIP.
2. Copy the `src` folder into the root of your RentBhutan project.
3. Allow Windows to replace the three matching files:
   - `src/app/forgot_password.jsx`
   - `src/app/verify-otp.jsx`
   - `src/app/reset-password.jsx`
4. In the project folder run:
   ```powershell
   npx expo start --go --lan -c
   ```
5. Test Forgot Password using an email address registered in Firebase Authentication.

## Firebase requirement
In Firebase Console, open Authentication > Sign-in method and ensure the
Email/Password provider is enabled. Firebase must be able to send its reset
email. Check the project's email templates and authorized domains if delivery
or link handling fails.

## Scope and limitations
- This patch does not change the repository or create a commit.
- It does not implement Google/Facebook sign-in, cloud image uploads, or
  multi-device profile synchronization.
- It does not claim that the complete application has been runtime-tested.
- Keep a copy of your current three files before replacing them.
