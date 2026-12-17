function getTimestamp() {
  return new Date().toISOString();
}

const logger = {
  info(message) {
    console.log(`[INFO]  ${getTimestamp()} - ${message}`);
  },
  step(message) {
    console.log(`[STEP]  ${getTimestamp()} - ${message}`);
  },
  warn(message) {
    console.warn(`[WARN]  ${getTimestamp()} - ${message}`);
  },
  error(message) {
    console.error(`[ERROR] ${getTimestamp()} - ${message}`);
  },
};

module.exports = { logger };