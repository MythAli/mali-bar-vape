const CUSTOME_POCH = 1300000000000; // artificial epoch
const SHARD_ID = 4;

const generateRowId = (/* range 0-64 for shard/slot */): string => {
  let ts = new Date().getTime() - CUSTOME_POCH; // limit to recent
  const randid = Math.floor(Math.random() * 512);
  ts = ts * 64; // bit-shift << 6
  ts = ts + SHARD_ID;
  return ts * 512 + randid + '';
};

export default generateRowId;
