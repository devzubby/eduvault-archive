import { describe, expect, it, vi } from 'vitest';
import { appendDisputeEvidence, DISPUTE_STATUS } from '../disputeWorkflow';

describe('ownership dispute evidence', () => {
  it('rejects an unauthorized submitter without writing', async () => {
    const updateOne = vi.fn();
    const db = { collection: () => ({ findOne: async () => ({ _id: 'd1', status: DISPUTE_STATUS.OPENED, openedBy: 'buyer' }), updateOne }) };
    const result = await appendDisputeEvidence({ db, disputeId: 'd1', actor: 'other', evidence: { hash: 'x' } });
    expect(result.reason).toBe('unauthorized_evidence_submit');
    expect(updateOne).not.toHaveBeenCalled();
  });
});
