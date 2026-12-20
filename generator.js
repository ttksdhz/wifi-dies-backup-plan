"use strict";

const ENTRY_PARTS = [
  "Plan B:",
  "tie the message to a carrier pigeon,",
  "and if it comes back,",
  "we promote it to IT support",
  "and let it restart the router.",
];

function generateEntry() {
  return ENTRY_PARTS.join(" ");
}

module.exports = { generateEntry };
