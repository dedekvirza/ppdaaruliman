# Security Specification for Pesantren Daarul Iman

## Data Invariants
- Student registrations can only be created by signed-in users (or anyone if anonymous pendaftaran is allowed, but let's require sign-in for tracking). Actually, for easier access, maybe allow public creation but only admin read.
- Alumni can be created by anyone but must be verified by an admin.
- News, Announcements, Schedules, and Reports can ONLY be created/updated/deleted by admins.
- Donations can be created by anyone, but only readable by admins (or public if anonymized).
- Admins are defined in the `/admins/` collection by UID.

## The Dirty Dozen Payloads
1. **Identity Spoofing**: Attempt to create a student registration with someone else's `userId`.
2. **Privilege Escalation**: Attempt to add own UID to `/admins/` collection.
3. **State Shortcutting**: Attempt to change student `status` from `pending` to `accepted` as a non-admin.
4. **Shadow Field injection**: Adding `isAdmin: true` to a student document.
5. **PII Leak**: Non-admin attempting to list all `students` to get phone numbers.
6. **Report Tampering**: Non-admin attempting to delete a monthly report.
7. **Junk ID**: Attempting to create a document with a 1MB string as ID.
8. **Negative Donation**: Creating a donation with `amount: -100`.
9. **Future Schedule**: Creating a schedule with an invalid day name.
10. **Alumni Verification Bypass**: Non-admin setting `isVerified: true` on an alumni record.
11. **News Deletion**: Non-admin deleting a news post.
12. **Spam Announcement**: Flooding the system with 1MB announcements.

## Test Runner (Conceptual)
The rules will prevent all the above.

## Rules Implementation Strategy
- `isValidId(id)` helper.
- `isAdmin()` helper checking `/admins/$(request.auth.uid)`.
- `isValidStudent()`, `isValidAlumni()`, `isValidNews()`, etc.
- `allow list` on students only for admins.
- `allow get` on students only for admins or the creator (if we add creatorId).
