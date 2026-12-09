ALTER TABLE reservation_requests ADD COLUMN idempotency_key VARCHAR(64);
CREATE UNIQUE INDEX idx_request_idempotency_key ON reservation_requests (idempotency_key);
