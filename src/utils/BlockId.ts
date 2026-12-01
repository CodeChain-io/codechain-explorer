import { H256 } from "codechain-sdk/lib/core/classes";

/**
 * A block id is either a 256-bit (64 hex character) hash or a decimal block
 * number. Only the decimal form can collide: Number("00") is 0, so /block/0,
 * /block/00, /block/000 and /block/0000 all ask for the same block and the
 * indexer answers with the genesis block. Those spellings are rejected
 * instead, so a URL only ever shows the block it names. Hashes are passed
 * through untouched, including a bare 64-character run of digits, which
 * H256.check accepts.
 */
export function isCanonicalBlockId(id: string) {
    if (H256.check(id)) {
        return true;
    }
    return id === String(Number(id));
}
