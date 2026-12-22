BEGIN;

-- Only the former shared account owns these rows. Its learner data cascades on delete.
DELETE FROM "OtpCode" WHERE lower(btrim("email")) = 'demo@muonglab.vn';
DELETE FROM "User" WHERE lower(btrim("email")) = 'demo@muonglab.vn';

ALTER TABLE "User"
    DROP CONSTRAINT "User_retired_demo_locked",
    ADD CONSTRAINT "User_demo_email_reserved" CHECK (lower(btrim("email")) <> 'demo@muonglab.vn');

COMMIT;
